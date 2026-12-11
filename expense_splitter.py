"""Python Expense & Bill Splitter (CLI version for Level 5)."""


def split_bill(total_rupees: float, people: int, tip_pct: float = 0.0) -> dict[str, float]:
    if people <= 0:
        raise ValueError("Number of people must be at least 1.")
    tip_amount = round(total_rupees * (tip_pct / 100.0), 2)
    grand_total = round(total_rupees + tip_amount, 2)
    per_person = round(grand_total / people, 2)
    return {
        "base_rupees": round(total_rupees, 2),
        "tip_rupees": tip_amount,
        "grand_total": grand_total,
        "per_person": per_person,
    }


if __name__ == "__main__":
    result = split_bill(total_rupees=1450.0, people=4, tip_pct=5.0)
    print(f"Total with tip: ₹{result['grand_total']:.2f}")
    print(f"Each person pays: ₹{result['per_person']:.2f}")
