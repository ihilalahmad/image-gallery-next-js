import { UnsplashImage } from '@/types/unsplash_image';
import Image from 'next/image';
import styles from './topic-page.module.css';
import { Alert } from '@/components/bootstrap';
import { Metadata } from 'next';

interface TopicProps {
  params: {
    topic: string;
  };
}

export const generateMetadata = (props: TopicProps): Metadata => {
  const topic = props.params.topic;
  return {
    title: `${topic} - Image Gallery`,
  };
};

export const generateStaticParams = async () => {
  return ['health', 'fitness', 'coding', 'car', 'cat', 'dog'].map((topic) => ({
    topic,
  }));
};

const Topic = async (props: TopicProps) => {
  const topic = props.params.topic;

  const response = await fetch(
    `https://api.unsplash.com/photos/random?query=${topic}&count=30&client_id=${process.env.UNSPLASH_ACCESS_KEY}`
  );
  const images: UnsplashImage[] = await response.json();

  return (
    <div className='d-flex flex-column align-items-center'>
      <Alert>
        This page uses <strong>generateStaticParams</strong> to render and cache
        static pages at build time, even though the URL has a dynamic parameter.
        Pages that are not included in generateStaticParams will be fetched &
        rendered on first access and then{' '}
        <strong>cached for subsequent requests</strong>
        (this can be disabled).
      </Alert>
      <h1>{topic}</h1>
      {images.map((image) => (
        <Image
          className={styles.image}
          key={image.urls.raw}
          src={image.urls.raw}
          width={250}
          height={250}
          alt={image.description}
        />
      ))}
    </div>
  );
};

export default Topic;
