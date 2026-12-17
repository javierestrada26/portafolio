export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  status: "published" | "draft";
};

// Add your articles here when they are ready. The blog UI only lists published posts.
export const blogPosts: BlogPost[] = [];
