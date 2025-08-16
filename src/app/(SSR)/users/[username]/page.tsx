import { UnsplashUser } from '@/types/unsplash_user';
import { notFound } from 'next/navigation';
import { Alert } from '@/components/bootstrap';

interface UserProps {
  params: {
    username: string;
  };
}

const getUser = async (username: string): Promise<UnsplashUser> => {
  const response = await fetch(
    `https://api.unsplash.com/users/${username}?client_id=${process.env.UNSPLASH_ACCESS_KEY}`
  );

  if (response.status === 404) notFound();

  return await response.json();
};

export const generateMetadata = async (props: UserProps) => {
  const username = props.params.username;

  const user = await getUser(username);

  return {
    title:
      [user.first_name, user.last_name].filter(Boolean).join(' ') ||
      username + ' - Image Gallery',
  };
};

const User = async (props: UserProps) => {
  const username = props.params.username;

  const user = await getUser(username);

  return (
    <div>
      <Alert>
        This profile page uses <strong>generateMetadata</strong> to set the{' '}
        <strong>page title</strong> dynamically from the API response.
      </Alert>
      <h1>{user.username}</h1>
      <p>First Name: {user.first_name}</p>
      <p>Last Name: {user.last_name}</p>
      <a href={`https://unsplash.com/${user.username}`}>View Profile</a>
    </div>
  );
};

export default User;
