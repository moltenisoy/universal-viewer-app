import { ImageFile } from './types'

const imageCache = new Map<string, HTMLImageElement>()

export function preloadImage(url: string): Promise<HTMLImageElement> {
  if (imageCache.has(url)) {
    return Promise.resolve(imageCache.get(url)!)
  }

  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      imageCache.set(url, img)
      resolve(img)
    }
    img.onerror = reject
    img.src = url
  })
}

export function preloadAdjacentImages(
  images: ImageFile[],
  currentIndex: number,
  preloadCount: number = 2
): void {
  const indicesToPreload: number[] = []
  
  for (let i = 1; i <= preloadCount; i++) {
    const nextIndex = currentIndex + i
    const prevIndex = currentIndex - i
    
    if (nextIndex < images.length) {
      indicesToPreload.push(nextIndex)
    }
    
    if (prevIndex >= 0) {
      indicesToPreload.push(prevIndex)
    }
  }

  indicesToPreload.forEach(index => {
    const image = images[index]
    if (image && !imageCache.has(image.url)) {
      preloadImage(image.url).catch(() => {})
    }
  })
}

export function clearImageCache(): void {
  imageCache.clear()
}

export function removeFromCache(url: string): void {
  imageCache.delete(url)
}
