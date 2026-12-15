import useFindExamDoc from '@tdev-hooks/useFindExamDoc';
import { ExamItem } from '@tdev-models/ExamEvaluation/Exam';
import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import styles from '../styles.module.scss';
import StaticItem from './StaticItem';

interface Props {
    item: ExamItem;
    studentId: string;
    teacherId: string;
}

/** Abgabe der Schüler:in neben der Musterlösung */
const Row = observer(({ item, studentId, teacherId }: Props) => {
    const findDoc = useFindExamDoc();
    return (
        <div className={clsx(styles.row, item.kind !== 'code' && styles.compact)}>
            <div className={clsx(styles.cell)}>
                <StaticItem item={item} doc={findDoc(item, studentId)} />
            </div>
            <div className={clsx(styles.cell, styles.solution)}>
                <StaticItem item={item} doc={findDoc(item, teacherId)} />
            </div>
        </div>
    );
});

export default Row;
