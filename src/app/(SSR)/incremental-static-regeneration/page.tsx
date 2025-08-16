import { UnsplashImage } from '@/types/unsplash_image';
import Image from 'next/image';
import Link from 'next/link';
import { Alert } from '@/components/bootstrap';

export const metadata = {
  title: 'Incremental Static Regeneration - Image Gallery',
};

export const revalidate = 0;

const DynamicImage = async () => {
  const response = await fetch(
    'https://api.unsplash.com/photos/random?client_id=' +
      process.env.UNSPLASH_ACCESS_KEY,
    {
      next: { revalidate: 5 },
    }
  );
  const image: UnsplashImage = await response.json();

  const width = Math.min(500, image.width);
  const height = (width / image.width) * image.height;

  return (
    <div className='d-flex flex-column align-items-center'>
      <Alert>
        This page uses <strong>Incremental Static Regeneration</strong>. A new
        image is fetched every 5 seconds (after refreshing the page) and then
        served from the cache for that duration.
      </Alert>
      <Image
        src={image.urls.raw}
        width={width}
        height={height}
        alt={image.description}
        className='rounded shadow mw-100 mh-100'
      />
      by{' '}
      <Link href={'/users/' + image.user.username}>{image.user.username}</Link>
    </div>
  );
};

export default DynamicImage;
