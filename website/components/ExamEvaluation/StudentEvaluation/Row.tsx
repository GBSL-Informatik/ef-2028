import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import { ExamItem } from '../model';
import styles from '../styles.module.scss';
import useFindDoc from '../useFindDoc';
import StaticItem from './StaticItem';

interface Props {
    item: ExamItem;
    studentId: string;
    teacherId: string;
}

/** Abgabe der Schüler:in neben der Musterlösung */
const Row = observer(({ item, studentId, teacherId }: Props) => {
    const findDoc = useFindDoc();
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
