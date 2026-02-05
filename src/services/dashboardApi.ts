import axios from "axios";

export interface DashboardData {
  name: string;
  value: number;
}

export const dashboardApi = {
  getBarChartData: async (): Promise<DashboardData[]> => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
    const posts = res.data;
    const counts: { [key: string]: number } = {};
    posts.forEach((p: any) => (counts[p.userId] = (counts[p.userId] || 0) + 1));
    return Object.entries(counts).map(([k, v]) => ({ name: `کاربر ${k}`, value: v }));
  },

  getLineChartData: async (): Promise<DashboardData[]> => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/comments");
    const comments = res.data;
    const counts: { [key: string]: number } = {};
    comments.forEach((c: any) => (counts[c.postId] = (counts[c.postId] || 0) + 1));
    return Object.entries(counts)
      .slice(0, 10)
      .map(([k, v]) => ({ name: `پست ${k}`, value: v }));
  },

  getPieChartData: async (): Promise<DashboardData[]> => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
    const posts = res.data;
    const lessThan5 = posts.filter((p: any) => p.userId <= 5).length;
    const moreThan5 = posts.filter((p: any) => p.userId > 5).length;
    return [
      { name: "کاربران ۱-۵", value: lessThan5 },
      { name: "کاربران ۶-۱۰", value: moreThan5 },
    ];
  },
getColumnChartData: async (): Promise<DashboardData[]> => {
  return Array.from({ length: 6 }, (_, i) => ({
    name: `ماه ${i + 1}`,
    value: Math.floor(Math.random() * 100) + 10, 
  }));
},

getColumnLineData: async (): Promise<
  { name: string; column: number; line: number }[]
> => {
  return Array.from({ length: 6 }, (_, i) => ({
    name: `هفته ${i + 1}`,
    column: Math.floor(Math.random() * 100) + 10,
    line: Math.floor(Math.random() * 100) + 20,
  }));
},

getDonutChartData: async (): Promise<DashboardData[]> => {
  const categories = ["محصول A", "محصول B", "محصول C", "محصول D"];
  return categories.map((c) => ({
    name: c,
    value: Math.floor(Math.random() * 100) + 5,
  }));
},

  getBoxChartData: async (): Promise<DashboardData[]> => {
    return Array.from({ length: 8 }, (_, i) => ({
      name: `آیتم ${i + 1}`,
      value: Math.floor(Math.random() * 100),
    }));
  },
};
