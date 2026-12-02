
export default function handler(request, response) {
  // You can use Node.js features, npm packages, or secret API keys here
  response.status(200).json({
    text: 'Hello from Node.js running on Vercel!',
  });
}