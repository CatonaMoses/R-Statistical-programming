export interface NewsItem {
  id: string;
  title: string;
  date: string;
  description: string;
  imageUrl: string;
}

export const NewsService = {
  getAll: async (): Promise<NewsItem[]> => {
    const res = await fetch("https://ensuloschoolbackend.onrender.com/api/news-events");
    const data = await res.json();
    return data.data;
  },

  create: async (news: Omit<NewsItem, "id">): Promise<NewsItem> => {
    const res = await fetch("https://ensuloschoolbackend.onrender.com/api/news-events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(news),
    });
    const data = await res.json();
    return data.data;
  },

  update: async (id: string, news: Omit<NewsItem, "id">): Promise<NewsItem> => {
    const res = await fetch(`https://ensuloschoolbackend.onrender.com/api/news-events/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(news),
    });
    const data = await res.json();
    return data.data;
  },

  delete: async (id: string): Promise<boolean> => {
    const res = await fetch(`https://ensuloschoolbackend.onrender.com/api/news-events/${id}`, {
      method: "DELETE",
    });
    return res.ok;
  },
};
