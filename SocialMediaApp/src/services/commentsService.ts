type CreateCommentInput = {
  content: string;
};

export async function createCommentRequest(
  comment: CreateCommentInput,
  post_id: number,
  accessToken: string
) {
  const response = await fetch(`/api/posts/${post_id}/comments`, {
    method: 'POST',
    body: JSON.stringify(comment),
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to create comment');
  }

  return response.json();
}

type GetCommentsParams = {
  post_id: number;
  cursor?: string;
  limit?: number;
};

export async function getComments(pageParam: GetCommentsParams, token: string) {
  const searchParams = new URLSearchParams();
  const { post_id, cursor, limit } = pageParam;

  if (cursor) {
    searchParams.append('cursor', cursor);
  }

  if (limit) {
    searchParams.append('limit', limit.toString());
  }

  const url = `/api/posts/${post_id}/comments?${searchParams.toString()}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }

  const data = await response.json();

  return data.comments;
}
