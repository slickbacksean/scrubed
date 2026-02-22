"""
Content analysis engine - rule-based risk scoring for career-focused content.
"""

import re

# Basic profanity/controversial keyword lists (expand as needed)
PROFANITY_PATTERNS = [
    r"\b(shit|damn|hell|ass|wtf|omg)\b",
]
CONTROVERSIAL_TOPICS = [
    r"\b(politics|political|trump|biden|republican|democrat)\b",
    r"\b(religion|religious|atheist)\b",
]
RISKY_EMPLOYMENT = [
    r"\b(boss is|my boss|hate my job|quit|fired)\b",
    r"\b(sick day|call in sick|skip work)\b",
]


class ContentAnalyzer:
    """Rule-based risk scoring for career-focused content."""

    @staticmethod
    def score_post(text: str, engagement_count: int = 0) -> tuple[int, bool]:
        """
        Score a post from 0-100. Higher = riskier for career.
        Returns (risk_score, flagged).
        """
        text_lower = (text or "").lower()
        score = 0

        for pattern in PROFANITY_PATTERNS:
            if re.search(pattern, text_lower, re.IGNORECASE):
                score += 30
                break

        for pattern in CONTROVERSIAL_TOPICS:
            if re.search(pattern, text_lower, re.IGNORECASE):
                score += 25
                break

        for pattern in RISKY_EMPLOYMENT:
            if re.search(pattern, text_lower, re.IGNORECASE):
                score += 40
                break

        # High engagement on risky content amplifies risk
        if score > 0 and engagement_count > 100:
            score = min(100, score + 20)

        score = min(100, score)
        flagged = score >= 50

        return (score, flagged)
