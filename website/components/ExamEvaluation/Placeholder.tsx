import { ExamTask } from '@tdev-models/ExamEvaluation/Exam';
import clsx from 'clsx';
import styles from './styles.module.scss';

const Placeholder = ({ task }: { task: ExamTask }) => (
    <div className={clsx(styles.placeholder)}>{task.placeholder}</div>
);

export default Placeholder;
