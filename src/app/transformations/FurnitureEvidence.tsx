import EvidenceGallery from "./EvidenceGallery";

const captures = [
  [41, 1490, 700, "Office · Preferences", "The shopper selects office furniture, chooses comfort and posture, and sets a $700 budget."],
  [42, 1490, 741, "Office · Recommendation", "The assistant explains how the $499 Ergonomic Chair Pro fits the shopper’s needs and budget."],
  [38, 1490, 700, "Home · Preferences", "In a separate conversation, the shopper chooses home furniture and shares the same comfort goal and budget."],
  [39, 1490, 755, "Home · Recommendation", "The assistant recommends the $369 Ergonomic Chair for the home setup."],
  [40, 1490, 774, "Home · Follow-up", "When the product card fails to load, the assistant shares a link and offers a retry, human help or a discount request."],
  [43, 400, 784, "Widget · Welcome", "The opening screen shows the shop’s greeting, quick replies and message box."],
  [44, 406, 799, "Chat · First-order offer", "The shopper requests a first-order discount. The assistant asks for an email address, hidden here for privacy."],
  [45, 406, 803, "Chat · Chair comparison", "The assistant compares two chairs and shares both product links. The shopper’s email is hidden."],
  [46, 406, 798, "Chat · Standing desk", "The shopper asks about a desk for work. The assistant explains the height controls, sizes and storage options."],
  [47, 406, 798, "Chat · Desk follow-up", "A second capture of the same reply shows the $549 starting price and an offer to help choose a size."],
] as const;

export default function FurnitureEvidence() {
  return <EvidenceGallery captures={captures} prefix="/studio/furniture/chat-" />;
}
