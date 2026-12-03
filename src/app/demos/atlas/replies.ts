export const SUGGESTIONS = [
  {
    title: "Write a follow-up email",
    sub: "to a client who went quiet",
    prompt: "Write a short follow-up email to a client who hasn't replied to my proposal in a week.",
  },
  {
    title: "Explain a SQL query",
    sub: "line by line",
    prompt: "Explain what this does: SELECT customer_id, SUM(total) FROM orders GROUP BY customer_id HAVING SUM(total) > 500;",
  },
  {
    title: "Plan a product launch",
    sub: "in two weeks",
    prompt: "Give me a 2-week launch plan for a small Shopify store's new product.",
  },
  {
    title: "Summarize customer feedback",
    sub: "into themes",
    prompt: "Summarize this feedback into themes: 'shipping slow', 'love the quality', 'checkout confusing', 'arrived late', 'great packaging', 'couldn't find coupon field'.",
  },
];

const CANNED: Record<string, string> = {
  [SUGGESTIONS[0].prompt]: `Here's a short, friendly follow-up:

**Subject:** Quick check-in on the proposal

Hi Sarah,

I wanted to follow up on the proposal I sent last week. Happy to answer any questions or adjust the scope if something doesn't fit.

Would a 15-minute call this Thursday or Friday work for you?

Best,
Alex

**Why it works:**
- It's short, so it's easy to answer
- It offers a way to change the scope instead of just asking "any update?"
- It ends with a specific, low-effort next step`,
  [SUGGESTIONS[1].prompt]: `This query finds **customers who have spent more than $500 in total**.

\`\`\`sql
SELECT customer_id, SUM(total)   -- show each customer and their total spend
FROM orders                      -- look at the orders table
GROUP BY customer_id             -- one row per customer
HAVING SUM(total) > 500;         -- keep only customers above $500
\`\`\`

The key detail: **HAVING** filters *after* grouping, while **WHERE** filters individual rows *before* grouping. You can't use \`WHERE SUM(total) > 500\` because the sum doesn't exist yet at that point.`,
  [SUGGESTIONS[2].prompt]: `Here's a simple 2-week plan:

**Week 1: Build anticipation**
1. Day 1–2: Finish product photos and a short demo video
2. Day 3: Set up a "Coming soon" page with an email signup
3. Day 4–5: Post 3 teaser clips on Instagram and TikTok
4. Day 6–7: Email your list with a sneak peek and an early-access offer

**Week 2: Launch**
1. Day 8: Go live and send the launch email
2. Day 9–10: Run a small paid test ($20–30/day) on your best teaser
3. Day 11–12: Share early reviews and unboxing posts
4. Day 13–14: Send a "last chance" email for the launch discount

Want me to draft the launch email?`,
  [SUGGESTIONS[3].prompt]: `Three clear themes:

**1. Delivery speed** (2 mentions)
"shipping slow", "arrived late"

**2. Checkout friction** (2 mentions)
"checkout confusing", "couldn't find coupon field"

**3. Product & packaging quality** (2 mentions, positive)
"love the quality", "great packaging"

**Suggested next step:** make the coupon field visible on the cart page. It's a quick fix that addresses half of the complaints.`,
};

export function replyFor(prompt: string) {
  if (CANNED[prompt]) return CANNED[prompt];
  return `Good question. In the full version, this is where the model's answer would stream in.

This demo shows the **interface**: streaming text, markdown and code formatting, stopping a response mid-way, copying, regenerating, and keeping your chat history in the sidebar.

Try one of the suggested prompts to see a complete example answer.`;
}
