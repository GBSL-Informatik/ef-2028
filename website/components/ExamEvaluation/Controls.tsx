import {
    mdiAccountCheckOutline,
    mdiArrowLeft,
    mdiClipboardCheckOutline,
    mdiPrinter,
    mdiPrinterCheck
} from '@mdi/js';
import Button from '@tdev-components/shared/Button';
import type ExamEvaluationView from '@tdev-models/ExamEvaluation/ExamEvaluationView';
import { preparePrint } from '@tdev-models/ExamEvaluation/pagination';
import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import GroupSelect from './GroupSelect';
import styles from './styles.module.scss';

const printEvaluation = () => {
    preparePrint();
    window.print();
};

const Controls = observer(({ view }: { view: ExamEvaluationView }) => {
    const { printSettings } = view;
    return (
        <div className={clsx(styles.controls)}>
            <GroupSelect groups={view.groups} value={view.groupId} onChange={(id) => view.setGroupId(id)} />
            <Button
                text="Auswerten"
                icon={mdiClipboardCheckOutline}
                color="primary"
                onClick={() => view.evaluateGroup()}
                disabled={!view.group || view.isLoading}
                spin={view.isLoading}
            />
            <Button
                text="Testdruck"
                icon={mdiAccountCheckOutline}
                title="Zeigt deine eigenen Antworten als Schüler:innen-Abgabe an (2 Exemplare), um Layout und doppelseitigen Druck zu testen"
                onClick={() => view.evaluateTest()}
                disabled={view.isLoading}
            />
            {view.showEvaluation && (
                <>
                    <Button text="Drucken" icon={mdiPrinter} color="secondary" onClick={printEvaluation} />
                    {printSettings.collapsedTasks.size > 0 && (
                        <Button
                            text="Alle Aufgaben drucken"
                            icon={mdiPrinterCheck}
                            title="Ausgeblendete Aufgaben wieder mit den Abgaben drucken"
                            onClick={() => printSettings.expandAll()}
                        />
                    )}
                    <Button text="Meine Antworten" icon={mdiArrowLeft} onClick={() => view.showSolution()} />
                </>
            )}
            {view.loadState === 'error' && (
                <span className="badge badge--danger">Fehler beim Laden der Abgaben</span>
            )}
        </div>
    );
});

export default Controls;
