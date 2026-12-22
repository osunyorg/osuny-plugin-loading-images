class ImageLoadState {
    constructor (picture) {
        this.element = picture;
        this.img = picture.querySelector('img');
        if (this.img.complete) this.setClass();
        this.img.addEventListener('load', this.setClass.bind(this));
    }
    setClass() {
        this.element.classList.add('is-loaded');
    }
};

window.osuny = window.osuny || {};
window.osuny.ImageLoadState = ImageLoadState;

window.osuny.page.registerComponent({
    name: 'ImageLoadState',
    selector: 'picture',
    klass: window.osuny.ImageLoadState
});
