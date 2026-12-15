import { useStore } from '@tdev-hooks/useStore';
import { ExamItem } from '@tdev-models/ExamEvaluation/Exam';
import findExamDoc from '@tdev-models/ExamEvaluation/findExamDoc';

const useFindExamDoc = () => {
    const documentStore = useStore('documentStore');
    return (item: ExamItem, authorId: string) => findExamDoc(documentStore, item, authorId);
};

export default useFindExamDoc;
