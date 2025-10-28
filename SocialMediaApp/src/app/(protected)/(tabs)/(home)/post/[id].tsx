import FeedPostItem from '@/components/FeedPostItem';
import { useAuth } from '@/providers/AuthProvider';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Text, FlatList } from 'react-native';
import { getPost } from '@/services/postService';
import Head from 'expo-router/head';
import CommentListItem from '@/components/CommentListItem';
import NewCommentInput from '@/components/NewCommentInput';
import { getComments } from '@/services/commentsService';

export default function PostDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ['posts', id],
    queryFn: () => getPost(id, session?.accessToken!),
    staleTime: 10 * 1000,
  });

  const comments = useInfiniteQuery({
    queryKey: ['posts', id, 'comments'],
    queryFn: ({ pageParam }) =>
      getComments(
        { post_id: parseInt(id), ...pageParam },
        session?.accessToken!
      ),
    initialPageParam: { limit: 3, cursor: undefined },
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length === 0) {
        return undefined;
      }
      return {
        limit: 5,
        cursor: lastPage[lastPage.length - 1].id,
      };
    },
  });

  if (isLoading) {
    return <ActivityIndicator />;
  }

  if (error) {
    return <Text>Post Not found</Text>;
  }

  return (
    <>
      <Head>
        <title>Tweet from {data.author.name}</title>
        <meta name='description' content={data.content} />
      </Head>

      <FlatList
        ListHeaderComponent={() => (
          <>
            <FeedPostItem post={data} />
            <Text className='text-lg font-semibold text-neutral-600 p-2'>
              Comments
            </Text>
          </>
        )}
        data={comments.data?.pages.flat()}
        renderItem={({ item }) => <CommentListItem comment={item} />}
        onRefresh={comments.refetch}
        refreshing={comments.isRefetching}
        onEndReachedThreshold={2}
        onEndReached={() =>
          !comments.isFetchingNextPage &&
          comments.hasNextPage &&
          comments.fetchNextPage()
        }
        ListFooterComponent={() =>
          comments.isFetchingNextPage && <ActivityIndicator />
        }
      />

      <NewCommentInput post_id={data.id} />
    </>
  );
}
