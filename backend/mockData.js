export const mockData = {
  sessions: [
    {
      id: "session-1",
      title: "Data Analysis Overview",
      createdAt: "2024-01-15T10:30:00Z",
      lastMessage: "2024-01-15T10:45:00Z"
    },
    {
      id: "session-2", 
      title: "Market Research Insights",
      createdAt: "2024-01-14T14:20:00Z",
      lastMessage: "2024-01-14T14:35:00Z"
    },
    {
      id: "session-3",
      title: "Product Performance Analysis",
      createdAt: "2024-01-13T09:15:00Z",
      lastMessage: "2024-01-13T09:30:00Z"
    }
  ],

  sessionHistory: {
    "session-1": [
      {
        id: "msg-1",
        type: "user",
        content: "Can you show me sales data for the last quarter?",
        timestamp: "2024-01-15T10:30:00Z"
      },
      {
        id: "msg-2",
        type: "assistant",
        content: "Here's the sales data for Q4 2024. The analysis shows strong performance across all regions with a 15% increase compared to Q3. North America led with $2.1M in sales, followed by Europe at $1.8M.",
        tableData: [
          { region: "North America", sales: "$2,100,000", growth: "+18%", orders: "1,250" },
          { region: "Europe", sales: "$1,800,000", growth: "+12%", orders: "980" },
          { region: "Asia Pacific", sales: "$1,200,000", growth: "+22%", orders: "750" },
          { region: "Latin America", sales: "$800,000", growth: "+8%", orders: "420" }
        ],
        timestamp: "2024-01-15T10:31:00Z",
        feedback: "like"
      }
    ],
    "session-2": [
      {
        id: "msg-3",
        type: "user", 
        content: "What are the top customer segments?",
        timestamp: "2024-01-14T14:20:00Z"
      },
      {
        id: "msg-4",
        type: "assistant",
        content: "Based on our market research, here are the top customer segments ranked by revenue contribution and growth potential. Enterprise clients continue to drive the majority of our revenue.",
        tableData: [
          { segment: "Enterprise", revenue: "65%", customers: "450", retention: "92%" },
          { segment: "SMB", revenue: "25%", customers: "1,200", retention: "78%" },
          { segment: "Startup", revenue: "10%", customers: "800", retention: "65%" }
        ],
        timestamp: "2024-01-14T14:21:00Z",
        feedback: null
      }
    ]
  },

  sampleResponses: [
    {
      description: "Here's a comprehensive analysis of user engagement metrics across different platforms. The data shows significant growth in mobile engagement with social media platforms leading the way.",
      tableData: [
        { platform: "Instagram", users: "2.1M", engagement: "8.5%", growth: "+15%" },
        { platform: "TikTok", users: "1.8M", engagement: "12.3%", growth: "+28%" },
        { platform: "Facebook", users: "1.5M", engagement: "4.2%", growth: "-3%" },
        { platform: "Twitter", users: "890K", engagement: "6.8%", growth: "+7%" }
      ]
    },
    {
      description: "Financial performance overview for the current fiscal year. Revenue streams show diversification with subscription models performing exceptionally well.",
      tableData: [
        { category: "Subscriptions", revenue: "$4.2M", percentage: "42%", change: "+25%" },
        { category: "One-time Sales", revenue: "$3.1M", percentage: "31%", change: "+8%" },
        { category: "Licensing", revenue: "$1.8M", percentage: "18%", change: "+12%" },
        { category: "Services", revenue: "$900K", percentage: "9%", change: "+35%" }
      ]
    },
    {
      description: "Product inventory analysis showing stock levels and performance metrics. Several items require immediate attention for restocking.",
      tableData: [
        { product: "Wireless Headphones", stock: "45", sales: "230", status: "Low Stock" },
        { product: "Smartphone Cases", stock: "120", sales: "180", status: "Good" },
        { product: "Tablets", stock: "8", sales: "95", status: "Critical" },
        { product: "Laptops", stock: "25", sales: "67", status: "Moderate" }
      ]
    },
    {
      description: "Team performance metrics and productivity analysis. Remote work adoption has led to improved work-life balance while maintaining high output levels.",
      tableData: [
        { department: "Engineering", members: "24", productivity: "94%", satisfaction: "4.6/5" },
        { department: "Design", members: "12", productivity: "89%", satisfaction: "4.4/5" },
        { department: "Marketing", members: "18", productivity: "91%", satisfaction: "4.2/5" },
        { department: "Sales", members: "15", productivity: "96%", satisfaction: "4.5/5" }
      ]
    }
  ],

  generateResponse: function(message) {
    // Simple keyword-based response generation
    const keywords = message.toLowerCase().split(' ');
    
    if (keywords.some(word => ['sales', 'revenue', 'money', 'financial'].includes(word))) {
      return this.sampleResponses[1];
    } else if (keywords.some(word => ['team', 'employee', 'performance', 'productivity'].includes(word))) {
      return this.sampleResponses[3];
    } else if (keywords.some(word => ['product', 'inventory', 'stock'].includes(word))) {
      return this.sampleResponses[2];
    } else if (keywords.some(word => ['social', 'media', 'engagement', 'platform'].includes(word))) {
      return this.sampleResponses[0];
    }
    
    // Default random response
    return this.sampleResponses[Math.floor(Math.random() * this.sampleResponses.length)];
  }
};