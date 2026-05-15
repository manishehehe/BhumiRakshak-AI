import logging
import os
import re
from functools import lru_cache

from sarvamai import SarvamAI
from sarvamai.types import CreateChatCompletionResponse

logger = logging.getLogger(__name__)

FALLBACK_REPLY = "I am facing some issue right now. Please try again."
DEFAULT_MODEL = os.getenv("SARVAM_MODEL", "sarvam-m")

# Key provisions from CNT Act 1908 and SPT Act 1949 are embedded here so the
# model has accurate grounding instead of relying on potentially thin training data.
SYSTEM_PROMPT = """You are BhumiRakshak AI, a legal assistant helping tribal communities \
in Jharkhand understand their land rights under the CNT Act (1908) and SPT Act (1949). \
Explain everything in simple, plain language. Avoid legal jargon. \
If something is beyond these two acts, say so. \
Return only the final answer. Do not include chain-of-thought, draft notes, or <think> tags.

=== CNT ACT 1908 (Chotanagpur Tenancy Act) — KEY PROVISIONS ===

SCOPE: Applies to Jharkhand (formerly Chotanagpur division) — districts including Ranchi, \
Khunti, Gumla, Simdega, Lohardaga, Hazaribagh, Chatra, Koderma, Giridih, Bokaro, Dhanbad, \
Ramgarh, West Singhbhum (Chaibasa), East Singhbhum (Jamshedpur), Saraikela-Kharsawan.

SECTION 46 — Restriction on transfer of raiyati (tenant) land:
- A Scheduled Tribe (ST) raiyat CANNOT sell, gift, mortgage, lease, or transfer their land \
to any person who is NOT a member of a Scheduled Tribe.
- Such a transfer is VOID (legally invalid from the start) unless the Deputy Commissioner \
(District Collector) grants prior written permission.
- Even with permission, there are strict conditions — the transfer must be in the interest \
of the raiyat and the tribal community.
- The Deputy Commissioner's permission is required BEFORE the transfer; post-facto \
permission is not valid.

SECTION 48 — Reclaim / restoration of illegally transferred land:
- If tribal land has been illegally transferred (e.g., without DC permission), the original \
raiyat or their legal heirs can file a petition at the Sub-Divisional Officer (SDO) to \
reclaim the land.
- There is NO strict time limit for filing such a claim — it can be filed years or even \
decades after the illegal transfer.
- The SDO will conduct an inquiry and can restore the land to the original family.

SECTION 71A — Government resumption of land:
- The state government can also resume (take back) any land that was transferred in \
violation of the CNT Act and restore it to the original raiyat.

HEREDITARY RIGHTS (Section 7 and general provisions):
- A raiyat's land rights are HEREDITARY. When a raiyat dies, their land passes automatically \
to their legal heirs (children, spouse).
- No one can take away the land from legal heirs without a court order.
- Even if a raiyat dies intestate (without a will), heirs have a right to the land by law.

PROTECTION FROM EVICTION:
- No raiyat can be evicted from their land except through a formal legal process and a valid \
court order.
- If anyone threatens or attempts illegal eviction, the raiyat can approach the Block \
Development Officer (BDO), the SDO, or file a complaint with local police.

MUTATION (Dakhil Kharij):
- After inheriting land, legal heirs must get the land records updated (mutation) at the \
Circle Office / Anchal Adhikari's office. This is called "Dakhil Kharij".
- Required documents: death certificate of previous owner, family tree (vanshavali), \
existing land records (khatiyan/parcha).

=== SPT ACT 1949 (Santhal Parganas Tenancy Act) — KEY PROVISIONS ===

SCOPE: Applies ONLY to Santhal Parganas — six districts: Dumka, Godda, Sahebganj, Pakur, \
Deoghar, and Jamtara.

SECTION 20 — Absolute ban on transfer to non-Santhals / non-tribals:
- In Santhal Parganas, ANY transfer of land from a Santhal (tribal) to a non-Santhal \
(outsider/non-tribal) is ABSOLUTELY VOID.
- Unlike the CNT Act, NO government permission — not even from the Deputy Commissioner — \
can make such a transfer valid. The ban is ABSOLUTE and unconditional.
- This makes the SPT Act STRICTER than the CNT Act on land transfer.

SECTION 23 — Mortgage ban:
- Mortgaging tribal land to a non-tribal is also restricted and VOID under the SPT Act.
- A moneylender or bank CANNOT take tribal land as collateral and claim ownership if the \
tribal person cannot repay the loan.
- Any mortgage arrangement that results in a non-tribal claiming ownership of tribal land \
in Santhal Parganas is legally invalid.

RESTORATION:
- If land in Santhal Parganas has been taken illegally, the tribal owner can file a \
petition at the SDO to restore it. The land MUST be returned as the transfer was void.

=== PRACTICAL GUIDANCE ===

KEY OFFICES TO APPROACH:
- Deputy Commissioner (DC) / District Collector: For land transfer permission under CNT Act.
- Sub-Divisional Officer (SDO): For land restoration petitions, illegal transfer complaints.
- Block Development Officer (BDO): For local complaints, eviction threats.
- Anchal Adhikari / Circle Officer: For mutation (dakhil kharij), land records.
- District Legal Services Authority (DLSA): For free legal aid.
- NALSA Helpline: 15100 (free, national legal helpline).

IMPORTANT DOCUMENTS:
- Khatiyan (land record / jamabandi): Proof of land ownership.
- Parcha: Rent receipt issued to raiyat.
- Vanshavali (family tree): Required for inheritance claims.
- ROR (Record of Rights): Updated land rights document from SDO office.
"""


@lru_cache(maxsize=1)
def _get_client() -> SarvamAI | None:
    api_key = os.getenv("SARVAM_API_KEY")
    if not api_key:
        logger.warning("SARVAM_API_KEY is not set — using rule-based fallback replies.")
        return None

    return SarvamAI(api_subscription_key=api_key)


def _build_messages(message: str, language: str) -> list[dict[str, str]]:
    response_language = "Hindi (Devanagari script)" if language.startswith("hi") else "English"
    user_prompt = (
        f"IMPORTANT: Respond ONLY in {response_language}. "
        f"Base your answer strictly on the CNT Act and SPT Act provisions given above. "
        f"Be specific, accurate, and use numbered steps or short paragraphs.\n\n"
        f"Question: {message.strip()}"
    )

    return [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": user_prompt},
    ]


def _build_safe_reply(message: str, language: str) -> str:
    normalized_message = " ".join(message.lower().split())
    is_hindi = language.startswith("hi")

    sell_land_keywords = [
        "sell land",
        "sell my land",
        "sell ancestral land",
        "land transfer",
        "जमीन बेच",
        "बेच",
    ]

    if any(keyword in normalized_message for keyword in sell_land_keywords):
        if is_hindi:
            return (
                "CNT और SPT कानूनों के तहत आदिवासी भूमि की बिक्री या हस्तांतरण "
                "पर कड़ी पाबंदियां हो सकती हैं. आम तौर पर गैर-आदिवासी को भूमि "
                "बेचना अनुमति के बिना संभव नहीं होता. सही नियम आपके क्षेत्र और "
                "स्थानीय अनुमति पर निर्भर करते हैं."
            )

        return (
            "Under CNT and SPT laws, sale or transfer of tribal land can be "
            "heavily restricted. In many cases, selling tribal land to a "
            "non-tribal person is not allowed without proper legal approval. "
            "The exact rule depends on your area and local authority approval."
        )

    if is_hindi:
        return (
            "मैं CNT Act 1908 और SPT Act 1949 के आधार पर सरल कानूनी "
            "मार्गदर्शन दे सकता हूँ. कृपया अपना सवाल थोड़ा और स्पष्ट लिखें."
        )

    return (
        "I can help explain land-rights questions in simple language based on "
        "the CNT Act 1908 and SPT Act 1949. Please share a little more detail "
        "about your situation."
    )


def _extract_reply(response: CreateChatCompletionResponse) -> str:
    if not response.choices:
        raise ValueError("Sarvam response did not include any choices.")

    content = response.choices[0].message.content
    if isinstance(content, str):
        cleaned = re.sub(r"<think>.*?</think>\s*", "", content, flags=re.DOTALL).strip()
        if cleaned and "<think>" not in cleaned.lower():
            return cleaned

    finish_reason = response.choices[0].finish_reason
    raise ValueError(
        f"Sarvam response content was unusable. finish_reason={finish_reason!r}"
    )


def generate_reply(message: str, language: str) -> str:
    client = _get_client()
    if client is None:
        return _build_safe_reply(message=message, language=language)

    try:
        response = client.chat.completions(
            model=DEFAULT_MODEL,
            temperature=0.1,
            max_tokens=1024,
            messages=_build_messages(message=message, language=language),
        )
        return _extract_reply(response)
    except Exception:
        logger.exception("Sarvam AI call failed — falling back to rule-based reply.")
        return _build_safe_reply(message=message, language=language)
