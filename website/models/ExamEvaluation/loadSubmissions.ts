import { allDocuments as apiAllDocuments } from '@tdev-api/document';
import { documentRootIds, Exam, neededDocTypes } from '@tdev-models/ExamEvaluation/Exam';
import type DocumentStore from '@tdev-stores/DocumentStore';
import { runInAction } from 'mobx';

/**
 * Not `documentStore.apiLoadDocumentsFrom`: it adds the documents of all authors including every
 * `script_version`, which is very slow for versioned code blocks.
 */
const loadSubmissions = async (exam: Exam, authorIds: Set<string>, documentStore: DocumentStore) => {
    const docTypes = neededDocTypes(exam);
    const { data } = await apiAllDocuments(documentRootIds(exam), new AbortController().signal);
    const needed = data.filter((doc) => docTypes.has(doc.type) && authorIds.has(doc.authorId));
    runInAction(() => {
        needed.forEach((doc) => documentStore.addToStore(doc));
    });
};

export default loadSubmissions;
