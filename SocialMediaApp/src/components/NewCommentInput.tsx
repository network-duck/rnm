import {
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { createCommentRequest } from '@/services/commentsService';
import { useAuth } from '@/providers/AuthProvider';
import { useQueryClient } from '@tanstack/react-query';

type NewCommentInput = {
  post_id: number;
};

export default function NewCommentInput({ post_id }: NewCommentInput) {
  const [content, setContent] = useState('');

  const { session } = useAuth();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: () =>
      createCommentRequest({ content }, post_id, session?.accessToken!),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['posts', post_id] });

      setContent('');
    },
    onError: (error) => {
      Alert.alert('Failed to create post');
    },
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View className='p-4 flex-row items-center gap-2'>
        <TextInput
          placeholder='Add a comment...'
          value={content}
          onChangeText={setContent}
          className='bg-gray-200 p-4 rounded-[20px] flex-1'
          multiline
        />
        <Ionicons
          name='send'
          size={24}
          color={content.trim() ? 'royalblue' : 'gray'}
          onPress={() => mutate()}
          disabled={content.trim().length === 0 || isPending}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
