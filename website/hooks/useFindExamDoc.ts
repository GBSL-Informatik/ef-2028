import { DocumentModelType } from '@tdev-api/document';
import { useStore } from '@tdev-hooks/useStore';
import { docType, ExamItem } from '@tdev-models/ExamEvaluation/Exam';
import { orderBy } from 'es-toolkit/array';

/**
 * finds the main document of a document root for a specific author
 */
const useFindExamDoc = () => {
    const documentStore = useStore('documentStore');
    return (item: ExamItem, authorId?: string): DocumentModelType | undefined => {
        if (!authorId) {
            return undefined;
        }
        const type = docType(item);
        const docs = orderBy(
            documentStore.findByDocumentRoot(item.id).filter((d) => d.type === type),
            [(d) => (d.authorId === authorId ? 0 : 1), (d) => (d.uniqOnRoot === 'main' ? 0 : 1), 'createdAt'],
            ['asc', 'asc', 'asc']
        );
        const doc = docs[0];
        if (!doc) {
            return undefined;
        }
        // cms texte können auch geteilt (nicht pro Schüler:in) erfasst sein
        if (doc.authorId === authorId || item.kind === 'cms') {
            return doc;
        }
        return undefined;
    };
};

export default useFindExamDoc;
