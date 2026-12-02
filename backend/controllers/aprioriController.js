// import { AprioriService } from "../services/aprioriService.js";

// // ✅ Run Apriori Algorithm
// export const getFrequentlyBoughtTogether = async (req, res) => {
//   try {
//     const { minSupport = 0.02, minConfidence = 0.5, limit = 100 } = req.query;

//     console.log(
//       `🔍 Running Apriori Algorithm with minSupport=${minSupport}, minConfidence=${minConfidence}`,
//     );

//     const apriori = new AprioriService(
//       parseFloat(minSupport),
//       parseFloat(minConfidence),
//     );

//     const result = await apriori.run(parseInt(limit));

//     if (!result.success) {
//       return res.status(500).json({
//         success: false,
//         message: result.error || "Algorithm failed to run",
//       });
//     }

//     res.json({
//       success: true,
//       data: result.rules.slice(0, 20), // Top 20 rules
//       stats: result.stats,
//       frequentItemsets: result.frequentItemsets.slice(0, 10),
//     });
//   } catch (err) {
//     console.error("Apriori API Error:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ✅ Get recommendations for a specific product
// export const getProductRecommendations = async (req, res) => {
//   try {
//     const { productId } = req.params;
//     const { minSupport = 0.02, minConfidence = 0.5, limit = 5 } = req.query;

//     const apriori = new AprioriService(
//       parseFloat(minSupport),
//       parseFloat(minConfidence),
//     );

//     const result = await apriori.run(100);

//     if (!result.success || !result.rules.length) {
//       return res.json({ success: true, data: [] });
//     }

//     // Find rules where the product is in the antecedent
//     const relevantRules = result.rules.filter((rule) =>
//       rule.antecedent.includes(productId),
//     );

//     // Extract recommended products
//     const recommendations = relevantRules
//       .slice(0, parseInt(limit))
//       .map((rule) => ({
//         product: rule.consequentDetails[0],
//         confidence: rule.confidence,
//         support: rule.support,
//       }));

//     res.json({
//       success: true,
//       data: recommendations,
//     });
//   } catch (err) {
//     console.error("Product recommendations error:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

import { AprioriService } from "../services/aprioriService.js";

export const getFrequentlyBoughtTogether = async (req, res) => {
  try {
    const { minSupport = 0.02, minConfidence = 0.5, limit = 100 } = req.query;

    console.log(
      `🔍 Running Apriori Algorithm with minSupport=${minSupport}, minConfidence=${minConfidence}`,
    );

    const apriori = new AprioriService(
      parseFloat(minSupport),
      parseFloat(minConfidence),
    );

    const result = await apriori.run(parseInt(limit));

    if (!result.success) {
      console.log("⚠️ Apriori returned error:", result.error);
      return res.json({
        success: false,
        data: [],
        stats: result.stats || {},
        message: result.error || "Algorithm failed",
      });
    }

    res.json({
      success: true,
      data: result.rules || [],
      stats: result.stats || {},
      frequentItemsets: (result.frequentItemsets || []).slice(0, 10),
    });
  } catch (err) {
    console.error("❌ Apriori API Error:", err);
    res.status(500).json({
      success: false,
      message: err.message,
      data: [],
      stats: {},
    });
  }
};

export const getProductRecommendations = async (req, res) => {
  try {
    const { productId } = req.params;
    const { limit = 5 } = req.query;

    const apriori = new AprioriService(0.02, 0.5);
    const result = await apriori.run(100);

    if (!result.success || !result.rules.length) {
      return res.json({ success: true, data: [] });
    }

    const relevantRules = result.rules.filter((rule) =>
      rule.antecedent.includes(productId),
    );

    const recommendations = relevantRules
      .slice(0, parseInt(limit))
      .map((rule) => ({
        product: rule.consequentDetails[0],
        confidence: rule.confidence,
        support: rule.support,
      }));

    res.json({
      success: true,
      data: recommendations,
    });
  } catch (err) {
    console.error("Product recommendations error:", err);
    res.status(500).json({ message: err.message });
  }
};
