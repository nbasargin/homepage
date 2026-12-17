import { AfterViewInit, Component, computed, input, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import PhotoSwipeLightbox from 'photoswipe/lightbox';
import PhotoSwipe from 'photoswipe';
// @ts-expect-error
import PhotoSwipeDynamicCaption from 'photoswipe-dynamic-caption-plugin';
import { imageSizeFromFileName } from './image-size';

/** File names of images and thumbnails must contain the size, e.g., `name.750x500.jpg` */
export interface GalleryImage {
  imgSrc: string;
  thumbSrc: string;
  thumbAlt: string;
  /** Display height in px, thumbnails get smaller if the screen is too narrow */
  thumbHeight: number;
}

@Component({
  selector: 'hp-gallery',
  imports: [CommonModule, MatIconModule],
  template: `
    @for (item of items(); track item.image) {
      <a
        [href]="item.image.imgSrc"
        [attr.data-pswp-width]="item.imgSize.width"
        [attr.data-pswp-height]="item.imgSize.height"
        [style.width]="item.linkWidth"
      >
        <img
          loading="lazy"
          [attr.width]="item.thumbSize.width"
          [attr.height]="item.thumbSize.height"
          [src]="item.image.thumbSrc"
          [alt]="item.image.thumbAlt"
        />
      </a>
    }
  `,
  host: {
    '[attr.id]': 'galleryId',
  },
  styleUrl: 'gallery.css',
})
export class GalleryComponent implements AfterViewInit, OnDestroy {
  images = input.required<Array<GalleryImage>>();

  // image sizes are known upfront, this reserves the space and avoids layout jumps when lazy images load
  items = computed(() =>
    this.images().map((image) => {
      const imgSize = imageSizeFromFileName(image.imgSrc);
      const thumbSize = imageSizeFromFileName(image.thumbSrc);
      const thumbWidth = (image.thumbHeight * thumbSize.width) / thumbSize.height;
      return { image, imgSize, thumbSize, linkWidth: `min(100%, ${thumbWidth}px)` };
    }),
  );

  galleryId = `gallery_${Math.round(Math.random() * 9999999)}`;
  private lightbox: PhotoSwipeLightbox = new PhotoSwipeLightbox({
    gallery: `#${this.galleryId}`,
    children: 'a',
    pswpModule: PhotoSwipe,
  });

  ngAfterViewInit() {
    new PhotoSwipeDynamicCaption(this.lightbox, { type: 'below' });
    this.lightbox.init();
  }

  ngOnDestroy(): void {
    this.lightbox.destroy();
  }
}
