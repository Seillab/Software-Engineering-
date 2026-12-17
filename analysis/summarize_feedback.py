"""Aggregate a private JSON export from the feedback table; never prints raw comments."""
import argparse
import collections
import json
from pathlib import Path
from statistics import mean

SKILLS = {
    "requirements":"Requirements analysis", "design":"System design", "collaboration":"Git/GitHub collaboration",
    "implementation":"Software implementation", "testing":"Testing and validation", "teamwork":"Teamwork and problem solving",
}
TEACHING = {
    "organization":"Course organization","clarity":"Explanation clarity","materials":"Learning materials",
    "pace":"Appropriate pace","assessmentCriteria":"Assessment criteria","assessmentFairness":"Perceived assessment fairness",
    "participation":"Participation opportunities","activeEngagement":"Self-reported engagement","questions":"Comfort asking questions",
    "interaction":"Student–teacher interaction","support":"Access to guidance","feedback":"Useful feedback",
    "feedbackTiming":"Timely feedback","theoryPractice":"Theory–practice connection","project":"Authentic project learning",
    "milestoneReview":"Project review value","language":"Language comprehension","emiCommunication":"English technical communication",
    "future":"Future readiness","overall":"Overall satisfaction",
}
ACTIVITIES = dict(lectures="Lectures and examples",liveCoding="Live coding",git="Git/GitHub",project="Semester project",reviews="Project reviews",discussion="Discussion and teamwork")
PRIORITIES = dict(clarity="Clearer explanations",practice="Guided practice",project="Project mentoring",discussion="Interactive discussion",assessment="Assessment criteria",pace="Pace and workload",materials="Materials organization",emi="English-language support",team="Team support",none="No major change")
def parsed(row,key,default):
    v=row.get(key,default)
    if isinstance(v,str):
        try: v=json.loads(v)
        except (ValueError,TypeError): return default
    return v if isinstance(v,type(default)) else default
def rating(v):
    return type(v) is int and 1<=v<=5
def pct(n,d): return f"{100*n/d:.1f}%" if d else "—"
def avg(vals): return f"{mean(vals):.2f}" if vals else "—"
def summary(rows,include_legacy=False):
    versions=collections.Counter(r.get("instrument_version","2026.1") for r in rows)
    eligible=[r for r in rows if include_legacy or r.get("instrument_version")=="2026.2"]
    data=[dict(before=parsed(r,"before_ratings",{}),now=parsed(r,"now_ratings",{}),teach=parsed(r,"teaching_ratings",{}),activities=parsed(r,"activities",[]),priorities=parsed(r,"improvement_priorities",[]),comments=parsed(r,"comments",{})) for r in eligible]
    def nonblank(r):
        return any(rating(v) for k in ("before","now","teach") for v in r[k].values()) or bool(r["activities"] or r["priorities"]) or any(isinstance(v,str) and v.strip() for v in r["comments"].values())
    n=len(data); informative=sum(nonblank(r) for r in data)
    lines=["# Software Engineering course feedback — aggregate report",
           f"Input submissions: {len(rows)}; instrument versions: "+", ".join(f"{k}: {v}" for k,v in sorted(versions.items())),
           f"Submissions analyzed: {n}; nonblank: {informative} (not verified unique students).",
           "Default analysis includes only responses to instrument 2026.2 with the expanded use notice. Legacy data may be examined separately for course improvement, not automatically repurposed for awards.",
           "Ratings are self-reports. Blank/N/A excluded from means; no causal or objective achievement claim.",
           "\n## Paired perceived learning confidence","| Competency | Valid paired n | Before mean | Now mean | Mean change | Improved / unchanged / declined |","|---|---:|---:|---:|---:|---:|"]
    for k,label in SKILLS.items():
        pairs=[(r["before"].get(k),r["now"].get(k)) for r in data]
        pairs=[(a,b) for a,b in pairs if rating(a) and rating(b)]
        d=[b-a for a,b in pairs]
        lines.append(f"| {label} | {len(pairs)} | {avg([a for a,b in pairs])} | {avg([b for a,b in pairs])} | {avg(d)} | {sum(v>0 for v in d)} / {sum(v==0 for v in d)} / {sum(v<0 for v in d)} |")
    lines+=["\n## Teaching and engagement","| Item | Valid n | Blank/N/A | Mean / 5 | 4–5 proportion | Counts 1/2/3/4/5 |","|---|---:|---:|---:|---:|---:|"]
    for k,label in TEACHING.items():
        x=[r["teach"].get(k) for r in data];x=[v for v in x if rating(v)]
        lines.append(f"| {label} | {len(x)} | {n-len(x)} | {avg(x)} | {pct(sum(v>=4 for v in x),len(x))} | {' / '.join(str(x.count(i)) for i in range(1,6))} |")
    for field,labels,title in (("activities",ACTIVITIES,"Helpful activities"),("priorities",PRIORITIES,"Improvement priorities")):
        den=sum(any(v in labels for v in r[field]) for r in data)
        counts={k:sum(k in r[field] for r in data) for k in labels}
        lines += [f"\n## {title}",f"Denominator: {den} submissions selecting at least one valid option. Multiple choices may sum to more than 100%.","| Option | Count | Share |","|---|---:|---:|"]
        for k in sorted(labels,key=lambda k:(-counts[k],labels[k])):
            lines.append(f"| {labels[k]} | {counts[k]} | {pct(counts[k],den)} |")
    lines += ["\n## Qualitative review and action plan","The following counts indicate how much written evidence is available, not its sentiment:"]
    for k in ("impact","improve","future"):
        count=sum(isinstance(r["comments"].get(k),str) and bool(r["comments"][k].strip()) for r in data)
        lines.append(f"- {k}: {count} nonblank responses.")
    lines += ["\nManually code recurring strengths and limitations; paraphrase non-identifying themes and select measurable changes. Never publish raw comments. Supplement with official course evaluations, assessment evidence and teaching materials.","","| Theme | Proposed action | Target date | Follow-up evidence |","|---|---|---|---|"]
    return "\n".join(lines)+"\n"
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input",type=Path)
    parser.add_argument("--output",type=Path,required=True)
    parser.add_argument("--course-improvement-only-include-legacy",action="store_true")
    args=parser.parse_args()
    rows=json.loads(args.input.read_text(encoding="utf-8"))
    if isinstance(rows,dict): rows=rows.get("rows")
    if not isinstance(rows,list) or any(not isinstance(r,dict) for r in rows): raise SystemExit("Expected an array of feedback objects or an object with rows.")
    args.output.write_text(summary(rows,args.course_improvement_only_include_legacy),encoding="utf-8")
if __name__=="__main__": main()
