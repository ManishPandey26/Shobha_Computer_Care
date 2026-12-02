// import Order from "../models/Order.js";
// import Product from "../models/Product.js";

// // ✅ Apriori Algorithm Implementation
// export class AprioriService {
//   constructor(minSupport = 0.02, minConfidence = 0.5) {
//     this.minSupport = minSupport;
//     this.minConfidence = minConfidence;
//   }

//   // 1️⃣ Get all transactions (orders with product IDs)
//   async getTransactions(limit = 1000) {
//     const orders = await Order.find({
//       status: { $nin: ["cancelled", "pending"] },
//     })
//       .limit(limit)
//       .populate("items.product", "name category price images");

//     const transactions = orders.map((order) =>
//       order.items.map((item) => String(item.product._id)),
//     );

//     return transactions;
//   }

//   // 2️⃣ Calculate support for itemsets
//   calculateSupport(transactions, itemset) {
//     let count = 0;
//     const itemsetSet = new Set(itemset);

//     for (const transaction of transactions) {
//       const transactionSet = new Set(transaction);
//       const hasAll =
//         itemsetSet.size <= transactionSet.size &&
//         [...itemsetSet].every((item) => transactionSet.has(item));

//       if (hasAll) count++;
//     }

//     return count / transactions.length;
//   }

//   // 3️⃣ Get frequent itemsets (items that meet minimum support)
//   getFrequentItemsets(transactions, items, k) {
//     const frequentItemsets = [];

//     // Generate combinations of size k
//     const combinations = this.getCombinations(items, k);

//     for (const combo of combinations) {
//       const support = this.calculateSupport(transactions, combo);
//       if (support >= this.minSupport) {
//         frequentItemsets.push({
//           items: combo,
//           support: support,
//         });
//       }
//     }

//     return frequentItemsets;
//   }

//   // 4️⃣ Generate combinations (helper function)
//   getCombinations(arr, k) {
//     if (k === 0) return [[]];
//     if (arr.length === 0) return [];

//     const result = [];
//     const [first, ...rest] = arr;

//     // Combinations with first element
//     const withFirst = this.getCombinations(rest, k - 1);
//     for (const combo of withFirst) {
//       result.push([first, ...combo]);
//     }

//     // Combinations without first element
//     const withoutFirst = this.getConsolidatedCombinations(rest, k);
//     for (const combo of withoutFirst) {
//       result.push(combo);
//     }

//     return result;
//   }

//   getConsolidatedCombinations(arr, k) {
//     if (k === 0) return [[]];
//     if (arr.length === 0) return [];

//     const result = [];
//     for (let i = 0; i < arr.length; i++) {
//       const rest = arr.slice(i + 1);
//       const combos = this.getConsolidatedCombinations(rest, k - 1);
//       for (const combo of combos) {
//         result.push([arr[i], ...combo]);
//       }
//     }
//     return result;
//   }

//   // 5️⃣ Generate association rules
//   generateRules(frequentItemsets, transactions) {
//     const rules = [];

//     for (const itemset of frequentItemsets) {
//       if (itemset.items.length < 2) continue;

//       // Generate all possible rule combinations
//       const combinations = this.getCombinations(
//         itemset.items,
//         itemset.items.length - 1,
//       );

//       for (const antecedent of combinations) {
//         const consequent = itemset.items.filter(
//           (item) => !antecedent.includes(item),
//         );

//         if (antecedent.length === 0 || consequent.length === 0) continue;

//         // Calculate confidence
//         const supportAntecedent = this.calculateSupport(
//           transactions,
//           antecedent,
//         );
//         const confidence =
//           supportAntecedent > 0 ? itemset.support / supportAntecedent : 0;

//         // Calculate lift
//         const supportConsequent = this.calculateSupport(
//           transactions,
//           consequent,
//         );
//         const lift = supportConsequent > 0 ? confidence / supportConsequent : 0;

//         if (confidence >= this.minConfidence && lift > 1) {
//           rules.push({
//             antecedent: antecedent,
//             consequent: consequent,
//             support: itemset.support,
//             confidence: confidence,
//             lift: lift,
//           });
//         }
//       }
//     }

//     // Sort by confidence descending
//     rules.sort((a, b) => b.confidence - a.confidence);

//     return rules;
//   }

//   // 6️⃣ Main method: Run Apriori Algorithm
//   async run(limit = 1000) {
//     try {
//       // Step 1: Get transactions
//       const transactions = await this.getTransactions(limit);

//       if (transactions.length === 0) {
//         return {
//           rules: [],
//           frequentItemsets: [],
//           message: "No transactions found",
//         };
//       }

//       // Step 2: Get unique items
//       const uniqueItems = [...new Set(transactions.flat())];

//       if (uniqueItems.length === 0) {
//         return { rules: [], frequentItemsets: [], message: "No items found" };
//       }

//       // Step 3: Find frequent itemsets
//       const allFrequentItemsets = [];

//       for (let k = 1; k <= 3; k++) {
//         const itemsets = this.getFrequentItemsets(transactions, uniqueItems, k);
//         allFrequentItemsets.push(...itemsets);
//       }

//       // Step 4: Generate association rules
//       const rules = this.generateRules(allFrequentItemsets, transactions);

//       // Step 5: Get product details for rules
//       const enrichedRules = await this.enrichRulesWithProductDetails(rules);

//       return {
//         success: true,
//         rules: enrichedRules,
//         frequentItemsets: allFrequentItemsets,
//         stats: {
//           totalTransactions: transactions.length,
//           totalProducts: uniqueItems.length,
//           totalRules: enrichedRules.length,
//           minSupport: this.minSupport,
//           minConfidence: this.minConfidence,
//         },
//       };
//     } catch (error) {
//       console.error("Apriori Algorithm Error:", error);
//       return {
//         success: false,
//         error: error.message,
//       };
//     }
//   }

//   // 7️⃣ Enrich rules with product details
//   async enrichRulesWithProductDetails(rules) {
//     const enrichedRules = [];

//     for (const rule of rules) {
//       // Get product details for antecedent
//       const antecedentProducts = await Product.find({
//         _id: { $in: rule.antecedent },
//       }).select("name category price images");

//       // Get product details for consequent
//       const consequentProducts = await Product.find({
//         _id: { $in: rule.consequent },
//       }).select("name category price images");

//       if (antecedentProducts.length > 0 && consequentProducts.length > 0) {
//         enrichedRules.push({
//           ...rule,
//           antecedentDetails: antecedentProducts,
//           consequentDetails: consequentProducts,
//         });
//       }
//     }

//     return enrichedRules;
//   }
// }

import Order from "../models/Order.js";
import Product from "../models/Product.js";

export class AprioriService {
  constructor(minSupport = 0.02, minConfidence = 0.5) {
    this.minSupport = minSupport;
    this.minConfidence = minConfidence;
  }

  // ✅ FIXED: Get transactions with proper null checks
  async getTransactions(limit = 1000) {
    try {
      const orders = await Order.find({
        status: { $nin: ["cancelled", "pending"] },
        "items.0": { $exists: true },
      })
        .limit(limit)
        .populate("items.product", "name category price images");

      const transactions = [];

      for (const order of orders) {
        const transaction = [];
        for (const item of order.items) {
          if (item && item.product && item.product._id) {
            transaction.push(String(item.product._id));
          }
        }
        // Only add transactions with at least 2 products
        if (transaction.length >= 2) {
          transactions.push(transaction);
        }
      }

      console.log(`📊 Found ${transactions.length} valid transactions`);
      return transactions;
    } catch (error) {
      console.error("Error getting transactions:", error);
      return [];
    }
  }

  // ✅ FIXED: Get combinations with proper handling
  getCombinations(arr, k) {
    if (k === 0) return [[]];
    if (arr.length === 0 || k > arr.length) return [];

    const result = [];
    for (let i = 0; i <= arr.length - k; i++) {
      const head = arr[i];
      const tailCombos = this.getCombinations(arr.slice(i + 1), k - 1);
      for (const combo of tailCombos) {
        result.push([head, ...combo]);
      }
    }
    return result;
  }

  // ✅ FIXED: Calculate support with null checks
  calculateSupport(transactions, itemset) {
    if (
      !transactions ||
      transactions.length === 0 ||
      !itemset ||
      itemset.length === 0
    ) {
      return 0;
    }

    let count = 0;
    const itemsetSet = new Set(itemset);

    for (const transaction of transactions) {
      const transactionSet = new Set(transaction);
      const hasAll = [...itemsetSet].every((item) => transactionSet.has(item));
      if (hasAll) count++;
    }

    return count / transactions.length;
  }

  // ✅ FIXED: Get frequent itemsets
  getFrequentItemsets(transactions, items, k) {
    if (
      !transactions ||
      transactions.length === 0 ||
      !items ||
      items.length === 0
    ) {
      return [];
    }

    const frequentItemsets = [];
    const combinations = this.getCombinations(items, k);

    for (const combo of combinations) {
      const support = this.calculateSupport(transactions, combo);
      if (support >= this.minSupport) {
        frequentItemsets.push({ items: combo, support });
      }
    }

    return frequentItemsets;
  }

  // ✅ FIXED: Main run method with error handling
  async run(limit = 1000) {
    try {
      console.log("🔍 Running Apriori Algorithm...");

      // Step 1: Get transactions
      const transactions = await this.getTransactions(limit);

      if (transactions.length === 0) {
        console.log("⚠️ No valid transactions found");
        return {
          success: true,
          rules: [],
          frequentItemsets: [],
          stats: {
            totalTransactions: 0,
            totalProducts: 0,
            totalRules: 0,
            minSupport: this.minSupport,
            minConfidence: this.minConfidence,
          },
        };
      }

      // Step 2: Get unique items
      const uniqueItems = [...new Set(transactions.flat())];

      if (uniqueItems.length === 0) {
        console.log("⚠️ No unique items found");
        return {
          success: true,
          rules: [],
          frequentItemsets: [],
          stats: {
            totalTransactions: transactions.length,
            totalProducts: 0,
            totalRules: 0,
            minSupport: this.minSupport,
            minConfidence: this.minConfidence,
          },
        };
      }

      console.log(
        `📊 ${transactions.length} transactions, ${uniqueItems.length} unique products`,
      );

      // Step 3: Find frequent itemsets (only size 2 for performance)
      const allFrequentItemsets = [];

      // Single items
      const singleItems = this.getFrequentItemsets(
        transactions,
        uniqueItems,
        1,
      );
      allFrequentItemsets.push(...singleItems);

      // Pairs (only if there are enough items)
      if (uniqueItems.length >= 2) {
        const pairs = this.getFrequentItemsets(transactions, uniqueItems, 2);
        allFrequentItemsets.push(...pairs);
      }

      console.log(`📊 Found ${allFrequentItemsets.length} frequent itemsets`);

      // Step 4: Generate association rules from pairs
      const rules = [];
      const pairItemsets = allFrequentItemsets.filter(
        (f) => f.items.length === 2,
      );

      for (const itemset of pairItemsets) {
        const [item1, item2] = itemset.items;

        // Rule: item1 → item2
        const supportAntecedent1 = this.calculateSupport(transactions, [item1]);
        const confidence1 =
          supportAntecedent1 > 0 ? itemset.support / supportAntecedent1 : 0;

        if (confidence1 >= this.minConfidence) {
          const products1 = await Product.find({
            _id: { $in: [item1] },
          }).select("name category price images");
          const products2 = await Product.find({
            _id: { $in: [item2] },
          }).select("name category price images");

          if (products1.length > 0 && products2.length > 0) {
            const supportAntecedent2 = this.calculateSupport(transactions, [
              item2,
            ]);
            const lift =
              supportAntecedent2 > 0 ? confidence1 / supportAntecedent2 : 0;

            rules.push({
              antecedent: [item1],
              consequent: [item2],
              antecedentDetails: products1,
              consequentDetails: products2,
              support: itemset.support,
              confidence: confidence1,
              lift: lift,
            });
          }
        }

        // Rule: item2 → item1
        const supportAntecedent2 = this.calculateSupport(transactions, [item2]);
        const confidence2 =
          supportAntecedent2 > 0 ? itemset.support / supportAntecedent2 : 0;

        if (confidence2 >= this.minConfidence) {
          const products1 = await Product.find({
            _id: { $in: [item2] },
          }).select("name category price images");
          const products2 = await Product.find({
            _id: { $in: [item1] },
          }).select("name category price images");

          if (products1.length > 0 && products2.length > 0) {
            const supportAntecedent1_2 = this.calculateSupport(transactions, [
              item1,
            ]);
            const lift =
              supportAntecedent1_2 > 0 ? confidence2 / supportAntecedent1_2 : 0;

            rules.push({
              antecedent: [item2],
              consequent: [item1],
              antecedentDetails: products1,
              consequentDetails: products2,
              support: itemset.support,
              confidence: confidence2,
              lift: lift,
            });
          }
        }
      }

      // Sort by confidence descending
      rules.sort((a, b) => b.confidence - a.confidence);

      console.log(`✅ Found ${rules.length} association rules`);

      return {
        success: true,
        rules: rules.slice(0, 20),
        frequentItemsets: allFrequentItemsets,
        stats: {
          totalTransactions: transactions.length,
          totalProducts: uniqueItems.length,
          totalRules: rules.length,
          minSupport: this.minSupport,
          minConfidence: this.minConfidence,
        },
      };
    } catch (error) {
      console.error("❌ Apriori Algorithm Error:", error);
      return {
        success: false,
        error: error.message,
        rules: [],
        frequentItemsets: [],
        stats: {
          totalTransactions: 0,
          totalProducts: 0,
          totalRules: 0,
          minSupport: this.minSupport,
          minConfidence: this.minConfidence,
        },
      };
    }
  }
}
