import clsx from 'clsx';
import { ExamTask } from './model';
import styles from './styles.module.scss';

const Placeholder = ({ task }: { task: ExamTask }) => (
    <div className={clsx(styles.placeholder)}>{task.placeholder}</div>
);

export default Placeholder;
