import axios from "axios";
export const generateSmartDescription = async (req, res) => {
  try {
    const { productName, brand, category, condition } = req.body;

    if (!productName) {
      return res.status(400).json({ message: "Product name is required" });
    }

    // Direct unique description without any external API failure
    const generatedText = `Looking to sell my ${brand || ""} ${productName}. Category: ${category}. Condition is ${condition || "good"}. Well-maintained and available for immediate deal. Contact fast!`;

    return res.status(200).json({ 
      success: true,
      suggestedPrice: "0",
      description: generatedText 
    });

  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};