import type { FestivalCampaign } from "../../../types/festival.types";

interface FestivalScheduleEditorProps {
  campaign: FestivalCampaign;
  update: <K extends keyof FestivalCampaign>(key: K, value: FestivalCampaign[K]) => void;
}

export default function FestivalScheduleEditor({
  campaign,
  update,
}: FestivalScheduleEditorProps) {
  return (
    <section className="admin-panel admin-form-section">
      <div className="admin-form-section-head">
        <span>06</span>
        <div>
          <h2>Scheduling and priority</h2>
          <p>Date-based visibility is evaluated while the website is open.</p>
        </div>
      </div>
      <div className="admin-demo-strip warning festival-schedule-notice">
        <strong>Frontend scheduling</strong>
        <span>
          This demo checks dates in the visitor’s browser. It cannot publish while all browsers are
          closed; reliable scheduling will require the future backend.
        </span>
      </div>
      <div className="admin-form-grid">
        <label className="admin-field">
          <span>Start date</span>
          <input type="date" value={campaign.startDate} onChange={(event) => update("startDate", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Start time</span>
          <input type="time" value={campaign.startTime} onChange={(event) => update("startTime", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>End date</span>
          <input type="date" value={campaign.endDate} onChange={(event) => update("endDate", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>End time</span>
          <input type="time" value={campaign.endTime} onChange={(event) => update("endTime", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Campaign priority: {campaign.priority}</span>
          <input
            type="range"
            min="1"
            max="100"
            value={campaign.priority}
            onChange={(event) => update("priority", Number(event.target.value))}
          />
          <small>When campaigns overlap, the highest enabled priority controls public placements.</small>
        </label>
        <label className="admin-field">
          <span>Campaign status</span>
          <select
            value={campaign.status}
            onChange={(event) =>
              update("status", event.target.value as FestivalCampaign["status"])
            }
          >
            <option>Draft</option>
            <option>Scheduled</option>
            <option>Active</option>
            <option>Expired</option>
            <option>Disabled</option>
          </select>
        </label>
      </div>
      <label className="admin-switch">
        <input
          type="checkbox"
          checked={campaign.enabled}
          onChange={(event) => update("enabled", event.target.checked)}
        />
        <span />
        <div>
          <strong>Enable campaign</strong>
          <small>Eligible campaigns are still constrained by their configured schedule.</small>
        </div>
      </label>
    </section>
  );
}
