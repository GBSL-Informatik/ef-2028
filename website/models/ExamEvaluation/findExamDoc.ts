import { DocumentModelType } from '@tdev-api/document';
import type DocumentStore from '@tdev-stores/DocumentStore';
import { orderBy } from 'es-toolkit/array';
import { docType, ExamItem } from './Exam';

/** the main document of an exam item for one author */
const findExamDoc = (
    documentStore: DocumentStore,
    item: ExamItem,
    authorId: string
): DocumentModelType | undefined => {
    const type = docType(item);
    const [doc] = orderBy(
        documentStore.findByDocumentRoot(item.id).filter((d) => d.type === type),
        [(d) => (d.authorId === authorId ? 0 : 1), (d) => (d.uniqOnRoot === 'main' ? 0 : 1), 'createdAt'],
        ['asc', 'asc', 'asc']
    );
    if (!doc) {
        return undefined;
    }
    // cms texts may be shared instead of per student
    const isOwnOrShared = doc.authorId === authorId || item.kind === 'cms';
    return isOwnOrShared ? doc : undefined;
};

export default findExamDoc;
