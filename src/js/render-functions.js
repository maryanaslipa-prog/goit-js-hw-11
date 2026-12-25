import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const galleryContainer = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = new GLightbox({ selector: '.gallery-link', loop: true });

export const showLoader = () => {
  if (!loader) return;
  loader.classList.remove('is-hidden');
};
export const hideLoader = () => {
  if (!loader) return;
  loader.classList.add('is-hidden');
};
export const clearGallery = () => {
  if (!galleryContainer) return;
  galleryContainer.innerHTML = '';
};

export const createGallery = images => {
  if (!galleryContainer) return;
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${largeImageURL}" data-description="${tags}">
          <img
            class="gallery-image"
            src="${webformatURL}"
            alt="${tags}"
            loading="lazy"
          />
        </a>
        <div class="info">
          <p class="info-item"><b>Likes</b><span>${likes}</span></p>
          <p class="info-item"><b>Views</b><span>${views}</span></p>
          <p class="info-item"><b>Comments</b><span>${comments}</span></p>
          <p class="info-item"><b>Downloads</b><span>${downloads}</span></p>
        </div>
      </li>
    `
    )
    .join('');

  galleryContainer.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
};
