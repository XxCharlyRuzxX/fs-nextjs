const blog = [
  {
    id: 1,
    title: "HTML is easy",
    author: "Mr. HTML",
    url: "https://fullstackopen.com/part1/html_is_easy",
    likes: 10,
  },
  {
    id: 2,
    title: "Browser can execute only JavaScript",
    author: "Mr. JavaScript",
    url: "https://fullstackopen.com/part1/browser_can_execute_only_javascript",
    likes: 15,
  },
  {
    id: 3,
    title: "GET and POST requests",
    author: "Mr. HTTP",
    url: "https://fullstackopen.com/part1/get_and_post_requests",
    likes: 20,
  },
];

export const getBlogs = () => blog.toSorted((a, b) => b.likes - a.likes);
export const getBlogById = (id: number) => blog.find((b) => b.id === id);

export const incrementLikes = (id: number) => {
  const blog = getBlogById(id);
  if (blog) {
    blog.likes = blog.likes ? blog.likes + 1 : 1;
  }
};

export const addBlog = (
  title: string,
  author: string,
  url: string,
  likes: number,
) => {
  blog.push({ id: blog.length + 1, title, author, url, likes });
};
