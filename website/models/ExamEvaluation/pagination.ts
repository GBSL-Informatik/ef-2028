/**
 * Estimates the printed page count per student and adds a blank page after an odd count,
 * so that every exam starts on a new sheet in duplex printing.
 * Requires the screen to render with the printed width and font size
 * (see `.evaluation` in `website/components/ExamEvaluation/styles.module.scss`).
 */

/** must match `@page` in `website/components/ExamEvaluation/styles.module.scss` */
const PAGE_HEIGHT_MM = 297;
const PAGE_MARGIN_MM = 12;
const PX_PER_MM = 96 / 25.4;
const PAGE_CONTENT_HEIGHT = (PAGE_HEIGHT_MM - 2 * PAGE_MARGIN_MM) * PX_PER_MM;

export const UNIT_ATTR = 'data-print-unit';
export const UNIT_PROPS = { [UNIT_ATTR]: true };
/** the grading, pushed to the bottom of the last page */
export const FOOTER_ATTR = 'data-print-footer';
export const SPACER_ATTR = 'data-print-spacer';
export const STUDENT_ATTR = 'data-student';
export const PAD_ATTR = 'data-pad';
export const PAGES_ATTR = 'data-pages';
export const SPACER_VAR = '--print-spacer-height';

/** keeps rounding errors from pushing the grading onto an extra page */
const SAFETY_MARGIN = 8 * PX_PER_MM;

interface Layout {
    pages: number;
    /** in px */
    spacer: number;
}

/**
 * Simulates page breaks: print units (`break-inside: avoid`) move to the next page when they do not fit.
 */
export const computeLayout = (article: HTMLElement): Layout => {
    const units = Array.from(article.querySelectorAll<HTMLElement>(`[${UNIT_ATTR}]`));
    let pages = 1;
    let used = 0;
    let prevBottom: number | undefined;
    for (const unit of units) {
        const rect = unit.getBoundingClientRect();
        const gap = prevBottom === undefined ? 0 : Math.max(0, rect.top - prevBottom);
        prevBottom = rect.bottom;
        if (used > 0 && used + gap + rect.height > PAGE_CONTENT_HEIGHT) {
            pages += 1;
            used = rect.height;
        } else {
            used += (used > 0 ? gap : 0) + rect.height;
        }
        // units taller than a page are broken anyway
        while (used > PAGE_CONTENT_HEIGHT) {
            pages += 1;
            used -= PAGE_CONTENT_HEIGHT;
        }
    }
    const footer = article.querySelector<HTMLElement>(`[${FOOTER_ATTR}]`);
    if (!footer) {
        return { pages, spacer: 0 };
    }
    const rect = footer.getBoundingClientRect();
    const gap = prevBottom === undefined ? 0 : Math.max(0, rect.top - prevBottom);
    const free = PAGE_CONTENT_HEIGHT - used - gap - rect.height - SAFETY_MARGIN;
    if (free >= 0) {
        return { pages, spacer: free };
    }
    // does not fit anymore: grading goes to the bottom of the next page
    const restOfPage = Math.max(0, PAGE_CONTENT_HEIGHT - used);
    return {
        pages: pages + 1,
        spacer: restOfPage + Math.max(0, PAGE_CONTENT_HEIGHT - gap - rect.height - SAFETY_MARGIN)
    };
};

export const preparePrint = (root: ParentNode = document) => {
    root.querySelectorAll<HTMLElement>(`[${STUDENT_ATTR}]`).forEach((article) => {
        const { pages, spacer } = computeLayout(article);
        article.style.setProperty(SPACER_VAR, `${Math.floor(spacer)}px`);
        article.setAttribute(PAGES_ATTR, `${pages}`);
        article.setAttribute(PAD_ATTR, pages % 2 === 1 ? 'true' : 'false');
    });
};
