import type StudentGroup from '@tdev-models/StudentGroup';
import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import styles from './styles.module.scss';

interface Props {
    groups: StudentGroup[];
    value: string;
    onChange: (groupId: string) => void;
}

const GroupSelect = observer(({ groups, value, onChange }: Props) => (
    <label className={clsx(styles.groupSelect)}>
        Lerngruppe
        <select value={value} onChange={(e) => onChange(e.target.value)}>
            <option value="">– Lerngruppe wählen –</option>
            {groups.map((g) => (
                <option key={g.id} value={g.id}>
                    {g.parent ? `${g.parent.name} / ${g.name}` : g.name} ({g.students.length})
                </option>
            ))}
        </select>
    </label>
));

export default GroupSelect;
