import {
    mdiAccountCheckOutline,
    mdiArrowLeft,
    mdiClipboardCheckOutline,
    mdiPrinter,
    mdiPrinterCheck
} from '@mdi/js';
import Button from '@tdev-components/shared/Button';
import { useStore } from '@tdev-hooks/useStore';
import { Exam } from '@tdev-models/ExamEvaluation/Exam';
import loadSubmissions from '@tdev-models/ExamEvaluation/loadSubmissions';
import { preparePrint } from '@tdev-models/ExamEvaluation/pagination';
import PrintSettings from '@tdev-models/ExamEvaluation/PrintSettings';
import type User from '@tdev-models/User';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import { orderBy } from 'es-toolkit/array';
import { observer } from 'mobx-react-lite';
import React from 'react';
import GroupSelect from './GroupSelect';
import SolutionEditor from './SolutionEditor';
import StudentEvaluation from './StudentEvaluation';
import styles from './styles.module.scss';

type LoadState = 'idle' | 'loading' | 'done' | 'error';
/**
 * wofür die Abgaben geladen werden:
 * group: Abgaben einer Lerngruppe
 * test: Testdruck (2 Exemplare, um auch die Leerseiten zwischen zwei Prüfungen zu testen)
 */
type Evaluated = { mode: 'test' } | { mode: 'group'; groupId: string };
const TEST_COPIES = 2;

const usePrintPreparation = () => {
    React.useEffect(() => {
        // auch beim Drucken via Ctrl+P die Leerseiten berechnen
        const onBeforePrint = () => preparePrint();
        window.addEventListener('beforeprint', onBeforePrint);
        return () => window.removeEventListener('beforeprint', onBeforePrint);
    }, []);
};

const printEvaluation = () => {
    preparePrint();
    window.print();
};

interface Props {
    exam: Exam;
}

/** Auswertung einer Prüfung: Abgaben einer Lerngruppe neben der Musterlösung, druckoptimiert */
const ExamEvaluation = observer(({ exam }: Props) => {
    const userStore = useStore('userStore');
    const groupStore = useStore('studentGroupStore');
    const documentStore = useStore('documentStore');
    const [groupId, setGroupId] = React.useState<string>('');
    const [loadState, setLoadState] = React.useState<LoadState>('idle');
    const [evaluated, setEvaluated] = React.useState<Evaluated | null>(null);
    const [printSettings] = React.useState(() => new PrintSettings());
    usePrintPreparation();

    const current = userStore.current;
    const groups = orderBy(
        groupStore.studentGroups.filter((g) => g.isActive),
        [(g) => g.parentIds.length, 'name'],
        ['asc', 'asc']
    );
    const group = groups.find((g) => g.id === groupId);
    const isTest = evaluated?.mode === 'test';
    // nach einem Gruppenwechsel sind die Abgaben der neuen Gruppe noch nicht geladen
    const evaluatedGroup = evaluated?.mode === 'group' && evaluated.groupId === groupId ? group : undefined;
    const students =
        isTest && current
            ? Array.from({ length: TEST_COPIES }, () => current)
            : evaluatedGroup
              ? orderBy(evaluatedGroup.students, ['lastName', 'firstName'], ['asc', 'asc'])
              : [];
    const groupName = isTest ? 'Testdruck' : (evaluatedGroup?.name ?? '');
    const showEvaluation = isTest || !!evaluatedGroup;

    const evaluate = (target: Evaluated, studentIds: string[] = []) => {
        if (!current) {
            return;
        }
        // nur Dokumente der gewählten Gruppe (bzw. eigene beim Testdruck) und der Lehrperson
        const authorIds = new Set<string>([current.id, ...studentIds]);
        setLoadState('loading');
        loadSubmissions(exam, authorIds, documentStore)
            .then(() => {
                setLoadState('done');
                setEvaluated(target);
            })
            .catch((err) => {
                console.warn('Error loading documents', err);
                setLoadState('error');
            });
    };

    const evaluateGroup = () => {
        if (!group) {
            return;
        }
        evaluate(
            { mode: 'group', groupId: group.id },
            group.students.map((student) => student.id)
        );
    };

    return (
        <Layout title={`Auswertung: ${exam.title}`} description="Auswertung der Prüfung für eine Lerngruppe">
            <main className={clsx(styles.main)}>
                <h1 className={clsx(styles.title)}>Auswertung: {exam.title}</h1>
                {!current?.hasElevatedAccess ? (
                    <div className="alert alert--warning">
                        Diese Seite ist nur für Lehrpersonen verfügbar.
                    </div>
                ) : (
                    <>
                        <div className={clsx(styles.controls)}>
                            <GroupSelect groups={groups} value={groupId} onChange={setGroupId} />
                            <Button
                                text="Auswerten"
                                icon={mdiClipboardCheckOutline}
                                color="primary"
                                onClick={evaluateGroup}
                                disabled={!group || loadState === 'loading'}
                                spin={loadState === 'loading'}
                            />
                            <Button
                                text="Testdruck"
                                icon={mdiAccountCheckOutline}
                                title="Zeigt deine eigenen Antworten als Schüler:innen-Abgabe an (2 Exemplare), um Layout und doppelseitigen Druck zu testen"
                                onClick={() => evaluate({ mode: 'test' })}
                                disabled={loadState === 'loading'}
                            />
                            {showEvaluation && (
                                <>
                                    <Button
                                        text="Drucken"
                                        icon={mdiPrinter}
                                        color="secondary"
                                        onClick={printEvaluation}
                                    />
                                    {printSettings.collapsedTasks.size > 0 && (
                                        <Button
                                            text="Alle Aufgaben drucken"
                                            icon={mdiPrinterCheck}
                                            title="Ausgeblendete Aufgaben wieder mit den Abgaben drucken"
                                            onClick={() => printSettings.expandAll()}
                                        />
                                    )}
                                    <Button
                                        text="Meine Antworten"
                                        icon={mdiArrowLeft}
                                        onClick={() => setEvaluated(null)}
                                    />
                                </>
                            )}
                            {loadState === 'error' && (
                                <span className="badge badge--danger">Fehler beim Laden der Abgaben</span>
                            )}
                        </div>
                        {showEvaluation ? (
                            <Evaluation
                                exam={exam}
                                students={students}
                                groupName={groupName}
                                teacherId={current.id}
                                printSettings={printSettings}
                            />
                        ) : (
                            <SolutionEditor exam={exam} />
                        )}
                    </>
                )}
            </main>
        </Layout>
    );
});

interface EvaluationProps {
    exam: Exam;
    students: User[];
    groupName: string;
    teacherId: string;
    printSettings: PrintSettings;
}

const Evaluation = ({ exam, students, groupName, teacherId, printSettings }: EvaluationProps) => {
    if (students.length === 0) {
        return <div className="alert alert--info">Die Lerngruppe enthält keine Schüler:innen.</div>;
    }
    return (
        <div className={clsx(styles.evaluation)}>
            {students.map((student, idx) => (
                <React.Fragment key={`${student.id}-${idx}`}>
                    <StudentEvaluation
                        exam={exam}
                        student={student}
                        groupName={groupName}
                        teacherId={teacherId}
                        printSettings={printSettings}
                    />
                    <div className={clsx(styles.blankPage)}>Diese Seite wurde absichtlich leer gelassen.</div>
                </React.Fragment>
            ))}
        </div>
    );
};

export default ExamEvaluation;
