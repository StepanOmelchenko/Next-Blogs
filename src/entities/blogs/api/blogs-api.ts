import { blogPosts, blogPostsInfo } from '@/entities/blogs/model/mock';
import { BlogPost, BlogPostInfo } from '@/entities/blogs/model/type';
import { baseApi } from '@/shared/api';

export const blogApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAll: build.query<BlogPost[], void>({
      queryFn: async () => {
        try {
          const data = await new Promise<BlogPost[]>((resolve) => {
            setTimeout(() => {
              resolve(blogPosts);
            }, 3000);
          });

          return { data };
        } catch (error) {
          return { error: { status: 'CUSTOM_ERROR', error: String(error) } };
        }
      },
      providesTags: ['Blog'],
    }),
    getBySlug: build.query<BlogPost | null, string>({
      queryFn: async (slug: string) => {
        try {
          const data = await new Promise<BlogPost | null>((resolve, reject) => {
            setTimeout(() => {
              const post = blogPosts.find((a) => a.slug === slug);

              if (post) {
                resolve(post);
              }

              reject(new Error('Post not found'));
            }, 1000);
          });

          return { data };
        } catch (error) {
          return { error: { status: 'CUSTOM_ERROR', error: String(error) } };
        }
      },
    }),
    getListInfo: build.query<BlogPostInfo[], void>({
      queryFn: async () => {
        try {
          const data = await new Promise<BlogPostInfo[]>((resolve) => {
            setTimeout(() => {
              resolve(blogPostsInfo);
            }, 3000);
          });

          return { data };
        } catch (error) {
          return { error: { status: 'CUSTOM_ERROR', error: String(error) } };
        }
      },
      providesTags: ['Blog'],
    }),
  }),
});

export const { useGetAllQuery, useGetBySlugQuery, useGetListInfoQuery } = blogApi;
