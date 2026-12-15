import { allDocuments as apiAllDocuments } from '@tdev-api/document';
import { documentRootIds, Exam, neededDocTypes } from '@tdev-models/ExamEvaluation/Exam';
import type DocumentStore from '@tdev-stores/DocumentStore';
import { runInAction } from 'mobx';

/**
 * Lädt die Abgaben der angegebenen Autor:innen in den Store.
 *
 * Nicht `documentStore.apiLoadDocumentsFrom` verwenden: Das lädt alle Dokumente aller
 * Autor:innen inkl. sämtlicher `script_version`s und fügt sie einzeln in den Store ein,
 * was bei versionierten Code-Blöcken sehr langsam ist.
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
