import { action, observable } from 'mobx';

/**
 * Aufgaben, deren Abgaben nicht gedruckt werden (nur Titel, Punkte und Kommentar).
 * Gilt für alle Schüler:innen und wird bewusst nicht persistiert.
 */
class PrintSettings {
    readonly collapsedTasks = observable.set<number>();

    isCollapsed(taskIdx: number) {
        return this.collapsedTasks.has(taskIdx);
    }

    @action
    toggle(taskIdx: number) {
        if (this.collapsedTasks.has(taskIdx)) {
            this.collapsedTasks.delete(taskIdx);
            return;
        }
        this.collapsedTasks.add(taskIdx);
    }

    @action
    expandAll() {
        this.collapsedTasks.clear();
    }
}

export default PrintSettings;
