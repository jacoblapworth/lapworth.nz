import { connection } from 'next/server'
import { Carousel } from '@/components/carousel'
import { CarouselItem } from './carousel-item'
import { getReadingWithThumbnails } from './oku'

export async function Bookshelf() {
  await connection()
  const books = await getReadingWithThumbnails().catch((error) => {
    console.error('Failed to load the Oku bookshelf:', error)
    return []
  })

  if (books.length === 0) {
    return null
  }

  return (
    <Carousel
      items={books}
      renderItem={(item) => (
        <CarouselItem
          alt={`Book cover for "${item.title}"`}
          href={`https://oku.club/book/${item.slug}`}
          key={item.id}
          subtitle={item.subtitle}
          thumbnail={item.thumbnail}
          title={item.title}
        />
      )}
      title="Bookshelf"
    />
  )
}
