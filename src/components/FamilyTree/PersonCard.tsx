import type { FamilyMember } from "../../types/FamilyTreeTypes";
import { formatLifespan, getFullName, pinnedJobTitles } from "../../utils/FamilyTreeUtils";

interface PersonCardProps {
    person: FamilyMember;
    selected: boolean;
    // Greyed out when a family or group is picked and they aren't in it.
    dimmed: boolean;
}

const GENDER_ICON: Record<FamilyMember["gender"], string> = { male: "", female: "", other: "•" };

export default function PersonCard({ person, selected, dimmed }: PersonCardProps) {
    const name = getFullName(person) || "Unnamed";
    const deceased = !!person.deathDate;
    const lifespan = formatLifespan(person);
    const jobs = pinnedJobTitles(person);
    const classes = ["ft-card", `ft-card--${person.gender}`, deceased && "deceased", selected && "selected", dimmed && "dimmed"]
        .filter(Boolean)
        .join(" ");

    return (
        <div
            className={classes}
            style={person.lineColor ? { borderTopColor: person.lineColor } : undefined}
            title={`${name}${deceased ? " (deceased)" : ""}`}
        >
            <div className="ft-photo">
                {person.image
                    ? <img src={person.image} alt={name} draggable={false} />
                    : <span className="ft-initials">{(person.firstName[0] ?? "") + (person.lastName[0] ?? "") || "?"}</span>}
            </div>
            <div className="ft-info">
                <strong>{name}</strong>
                <span className="ft-info-meta">
                    {GENDER_ICON[person.gender] && <span className="ft-gender" aria-label={person.gender}>{GENDER_ICON[person.gender]}</span>}
                    {lifespan}
                    {deceased && <span className="ft-deceased-mark" aria-label="deceased">†</span>}
                </span>
                {jobs.map((job, i) => <span key={i} className="ft-info-occupation">{job}</span>)}
            </div>
        </div>
    );
}
