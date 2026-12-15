import { Exam } from '@tdev-models/ExamEvaluation/Exam';
import clsx from 'clsx';
import Placeholder from '../Placeholder';
import styles from '../styles.module.scss';
import EditableItem from './EditableItem';

/** eigene Antworten der Lehrperson (= Musterlösung), editierbar */
const SolutionEditor = ({ exam }: { exam: Exam }) => {
    return (
        <div className={clsx(styles.solutionEditor)}>
            <p className={clsx(styles.hint)}>
                Hier werden deine Antworten (= Musterlösung) angezeigt und können bearbeitet werden. Wähle
                eine Lerngruppe und klicke auf <b>Auswerten</b>, um die Abgaben der Gruppe zu laden.
            </p>
            {exam.tasks.map((task, tIdx) => (
                <section key={tIdx} className={clsx(styles.task)}>
                    <h2>{task.title}</h2>
                    {task.placeholder && <Placeholder task={task} />}
                    {task.items.map((item, iIdx) => (
                        <div key={iIdx} className={clsx(styles.editableItem)}>
                            <EditableItem item={item} />
                        </div>
                    ))}
                </section>
            ))}
        </div>
    );
};

export default SolutionEditor;
