import { BarChart3, Database, LineChart, Brain, Globe, Code2 } from "lucide-react";

export const PERSONAL_INFO = {
  name: "Abisola Ayodeji",
  role: "Senior Data Analyst",
  bio: "I transform complex datasets into clear, actionable strategic insights. Specializing in predictive modeling and interactive dashboard design.",
  social: {
    github: "alexdata", // real username needed for calendar
    linkedin: "https://linkedin.com",
    email: "alex@example.com"
  }
};

export const SKILLS = [
  { name: "Python / Pandas", icon: Code2 },
  { name: "SQL & Warehousing", icon: Database },
  { name: "Tableau / PowerBI", icon: BarChart3 },
  { name: "Machine Learning", icon: Brain },
  { name: "Statistical Analysis", icon: LineChart },
  { name: "Web Scraping", icon: Globe },
];

export const PROJECTS = [
  {
    slug: "customer-churn",
    title: "E-Commerce Customer Churn Analysis",
    description: "Identified key churn indicators using SQL and Python. Built a predictive model reducing churn by 15% in Q3.",
    tags: ["Python", "Scikit-Learn", "Tableau", "SQL"],
    metric: "15% Churn Reduction",
    chartData: [
      { date: "Jan", "Churn Rate": 22 },
      { date: "Feb", "Churn Rate": 19 },
      { date: "Mar", "Churn Rate": 15 },
      { date: "Apr", "Churn Rate": 12 },
    ],
    content: "We noticed a spike in user drop-off after the 14-day trial period. By analyzing session logs...",
    codeSnippet: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

# Load and prep data
df = pd.read_csv('customer_data.csv')
X = df.drop(['churn', 'customer_id'], axis=1)
y = df['churn']

# Train model
model = RandomForestClassifier(n_estimators=100)
model.fit(X_train, y_train)`
  },
  {
    slug: "supply-chain",
    title: "Global Supply Chain Dashboard",
    description: "Real-time visualization of logistics data. Automated reporting pipeline using Airflow and Google BigQuery.",
    tags: ["Power BI", "BigQuery", "ETL", "DAX"],
    metric: "20hrs/week Saved",
    chartData: null, // Example of project without chart
    content: "Manual reporting was taking the operations team 20 hours a week. I implemented an ETL pipeline...",
    codeSnippet: `SELECT 
  warehouse_id,
  AVG(delivery_time) as avg_time,
  COUNT(order_id) as total_orders
FROM \`logistics.orders\`
WHERE status = 'DELIVERED'
GROUP BY 1
HAVING avg_time > 24`
  },
];

export const EXPERIENCE = [
  { year: "2023 - Present", role: "Senior Data Analyst", company: "TechCorp", description: "Leading a team of 3 analysts." },
  { year: "2021 - 2023", role: "Data Associate", company: "StartUp Inc", description: "Built the first data warehouse." },
  { year: "2020 - 2021", role: "Junior Analyst", company: "FinData", description: "Specialized in Excel modeling." },
];

export const TESTIMONIALS = [
  { name: "Sarah Connor", role: "CTO, Skynet", text: "Abisola's models predicted our system load with 99% accuracy." },
  { name: "John Smith", role: "Product Manager", text: "The dashboard Abisola built is the first thing I check every morning." },
];