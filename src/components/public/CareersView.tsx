import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { Logo } from '../common/Logo';
import { TriStripe } from '../common/TriStripe';
import { StatusChip } from '../common/StatusChip';
import { CATEGORIES } from '../../data/mockData';
import { daysDiff, formatNaira, getJobStatus, STATUS_SORT_ORDER } from '../../utils/helpers';
import { Search, MapPin, Palette, ArrowRight, Sparkles, Heart } from 'lucide-react';
import { CareersFilter } from '../../types';
import { getStructuredLocationOptions, matchesLocationFilter } from '../../data/nigerianLocations';

export const CareersView: React.FC = () => {
  const { jobs, clients, openModal, careersFilter, setCareersFilter, careerBranding, navigate } = useApp();
  const { canAccessAts } = useAuth();

  const publishedJobs = useMemo(() => {
    return jobs.filter(j => j.listing.published && j.state !== 'draft');
  }, [jobs]);

  const structuredLocations = useMemo(() => {
    const liveJobLocations = publishedJobs.map(j => j.location);
    return getStructuredLocationOptions(liveJobLocations);
  }, [publishedJobs]);

  const filteredJobs = useMemo(() => {
    const q = careersFilter.q.trim().toLowerCase();
    const loc = careersFilter.loc;
    const cat = careersFilter.cat;
    const type = careersFilter.type;
    const stFilter = careersFilter.status;

    return publishedJobs
      .filter(j => {
        const st = getJobStatus(j);

        if (loc && !matchesLocationFilter(j.location, loc)) return false;
        if (cat && j.category !== cat) return false;
        if (type && j.type !== type) return false;

        if (stFilter === 'open' && st !== 'Open') return false;
        if (stFilter === 'soon' && st !== 'Closing soon') return false;
        if (stFilter === 'done' && st !== 'Filled' && st !== 'Closed') return false;

        if (q) {
          const haystack = (
            j.title +
            ' ' +
            j.category +
            ' ' +
            j.location +
            ' ' +
            j.must.concat(j.nice).map(m => m.label).join(' ')
          ).toLowerCase();
          const queryWords = q.split(/\s+/).filter(Boolean);
          if (!queryWords.every(word => haystack.includes(word))) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const stA = getJobStatus(a);
        const stB = getJobStatus(b);
        const diffStatus = (STATUS_SORT_ORDER[stA] ?? 9) - (STATUS_SORT_ORDER[stB] ?? 9);
        if (diffStatus !== 0) return diffStatus;
        return daysDiff(a.closes) - daysDiff(b.closes);
      });
  }, [publishedJobs, careersFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const listingsEl = document.getElementById('listings');
    if (listingsEl) {
      listingsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const clearFilters = () => {
    setCareersFilter({
      q: '',
      loc: '',
      cat: '',
      type: '',
      status: 'all'
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Recruiter / Admin Live Customization Ribbon */}
      {canAccessAts && (
        <aside
          aria-label="Career page management toolbar"
          style={{
            background: '#0B0F19',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            padding: '8px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '12px',
            color: '#94A3B8',
            position: 'relative',
            zIndex: 50
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#F8FAFC', fontWeight: 600 }}>
              <Palette size={14} style={{ color: careerBranding.primaryColor }} />
              Live Career Page Studio Active
            </span>
            <span>·</span>
            <span>Theme: <strong style={{ color: '#F1F5F9' }}>{careerBranding.theme}</strong></span>
            <span>·</span>
            <span>Brand: <strong style={{ color: '#F1F5F9' }}>{careerBranding.companyName}</strong></span>
            {careerBranding.customDomain && (
              <>
                <span>·</span>
                <span className="mono" style={{ color: '#38BDF8' }}>{careerBranding.customDomain}</span>
              </>
            )}
          </div>
          <button
            type="button"
            className="btn xs"
            onClick={() => navigate('career-builder')}
            style={{
              background: careerBranding.primaryColor,
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 600
            }}
          >
            <Palette size={12} /> Customize Page & Theme
          </button>
        </aside>
      )}

      <PublicHeader />

      {/* Hero Section - Supports Branded Background Overlay */}
      <section
        className="hero"
        style={
          careerBranding.heroBgUrl
            ? {
                backgroundImage: `linear-gradient(rgba(11, 15, 25, ${careerBranding.heroOverlayOpacity}), rgba(11, 15, 25, ${careerBranding.heroOverlayOpacity})), url("${careerBranding.heroBgUrl}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: '#fff'
              }
            : undefined
        }
      >
        <div className="gut">
          <div className="inner hero-grid">
            <div>
              <p
                className="eyebrow"
                style={careerBranding.heroBgUrl ? { color: '#38BDF8' } : undefined}
              >
                Careers · {careerBranding.companyName}
              </p>
              <h1
                className="caps"
                style={careerBranding.heroBgUrl ? { color: '#FFFFFF', textShadow: '0 2px 8px rgba(0,0,0,0.6)' } : undefined}
              >
                {careerBranding.heroHeadline || 'Western Seaside Resorts'}
              </h1>
              <p
                className="lead"
                style={careerBranding.heroBgUrl ? { color: '#E2E8F0', textShadow: '0 1px 4px rgba(0,0,0,0.5)' } : undefined}
              >
                {careerBranding.heroSubtitle || careerBranding.tagline || "We're looking for great people to join our growing team."}
              </p>

              <form className="searchbar" onSubmit={handleSearchSubmit} role="search">
                <div>
                  <label className="sr" htmlFor="f-q">
                    Job title or skill
                  </label>
                  <input
                    id="f-q"
                    type="search"
                    placeholder="Job title or skill (e.g. Node.js, Fleet, CRM)"
                    value={careersFilter.q}
                    onChange={e =>
                      setCareersFilter(prev => ({ ...prev, q: e.target.value }))
                    }
                    autoComplete="off"
                  />
                </div>
                <div>
                  <label className="sr" htmlFor="f-loc">
                    Location
                  </label>
                  <select
                    id="f-loc"
                    value={careersFilter.loc}
                    onChange={e =>
                      setCareersFilter(prev => ({ ...prev, loc: e.target.value }))
                    }
                    style={{ minWidth: '180px' }}
                  >
                    <option value="">All locations (Nigeria & Remote)</option>

                    {/* Major Metropolises & Commercial Hubs */}
                    <optgroup label="Popular Commercial Metropolises & Hubs">
                      {structuredLocations.majorHubs.map(hub => (
                        <option key={hub} value={hub}>
                          {hub}
                        </option>
                      ))}
                    </optgroup>

                    {/* Remote & Flexible Options */}
                    <optgroup label="Remote & Flexible Work">
                      {structuredLocations.remoteOptions.map(r => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </optgroup>

                    {/* All 36 State Capitals (+ States) */}
                    <optgroup label="All 36 State Capitals">
                      {structuredLocations.capitals.map(cap => (
                        <option key={cap} value={cap}>
                          {cap}
                        </option>
                      ))}
                    </optgroup>

                    {/* Additional Live Listing Locations */}
                    {structuredLocations.customLiveLocations.length > 0 && (
                      <optgroup label="Other Locations">
                        {structuredLocations.customLiveLocations.map(loc => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </optgroup>
                    )}
                  </select>
                </div>
                <button
                  className="btn primary"
                  type="submit"
                  style={{ background: careerBranding.primaryColor, borderColor: careerBranding.primaryColor }}
                >
                  <Search size={16} /> Search roles
                </button>
              </form>
            </div>

            <div className="hero-mark">
              {careerBranding.logoUrl ? (
                <img
                  src={careerBranding.logoUrl}
                  alt={`${careerBranding.companyName} Logo`}
                  style={{
                    maxWidth: '320px',
                    width: '100%',
                    height: 'auto',
                    borderRadius: '12px',
                    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    display: 'block'
                  }}
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <img
                  src="/logo.png"
                  alt="Cube Tech Consults — Customer Excellence & Consulting"
                  style={{
                    maxWidth: '360px',
                    width: '100%',
                    height: 'auto',
                    borderRadius: '10px',
                    boxShadow: '0 12px 36px rgba(0, 0, 0, 0.5)',
                    border: '1px solid #26262A',
                    display: 'block'
                  }}
                  loading="eager"
                  decoding="async"
                />
              )}
            </div>
          </div>
        </div>
        <TriStripe />
      </section>

      {/* Culture & Company Values Showcase */}
      {careerBranding.values && careerBranding.values.length > 0 && (
        <section
          className="section gut"
          style={{
            background: 'var(--surface)',
            borderBottom: '1px solid var(--line)'
          }}
        >
          <div className="inner">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 32px' }}>
              <p className="eyebrow" style={{ color: careerBranding.primaryColor, fontWeight: 700 }}>
                Our Culture & Core Values
              </p>
              <h2 style={{ fontSize: '28px', fontWeight: 800, margin: '8px 0 12px' }}>
                Why Top Talent Choose {careerBranding.companyName}
              </h2>
              <p className="muted" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                {careerBranding.cultureDescription}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '20px'
              }}
            >
              {careerBranding.values.map((v, i) => (
                <div
                  key={v.id || i}
                  className="card"
                  style={{
                    padding: '24px',
                    borderRadius: '14px',
                    background: 'var(--bg)',
                    border: '1px solid var(--line)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: `${careerBranding.primaryColor}18`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: careerBranding.primaryColor
                    }}
                  >
                    <Heart size={20} />
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: 700, margin: 0, color: 'var(--ink)' }}>
                    {v.title}
                  </h3>
                  <p className="xs muted" style={{ lineHeight: '1.6', margin: 0 }}>
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Roles Section */}
      <section className="section gut">
        <div className="inner">
          <div className="sec-head">
            <h2>Roles and their status</h2>
            <span className="muted" id="count">
              {filteredJobs.length} {filteredJobs.length === 1 ? 'role' : 'roles'} shown
            </span>
          </div>

          <div className="filters">
            <div className="pills" role="group" aria-label="Role status">
              {[
                ['all', 'All'],
                ['open', 'Open'],
                ['soon', 'Closing soon'],
                ['done', 'Filled or closed']
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className="pill"
                  aria-pressed={careersFilter.status === key}
                  onClick={() =>
                    setCareersFilter(prev => ({
                      ...prev,
                      status: key as CareersFilter['status']
                    }))
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            <label className="sr" htmlFor="f-cat">
              Category
            </label>
            <select
              id="f-cat"
              value={careersFilter.cat}
              onChange={e =>
                setCareersFilter(prev => ({ ...prev, cat: e.target.value }))
              }
            >
              <option value="">All categories</option>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <label className="sr" htmlFor="f-type">
              Work type
            </label>
            <select
              id="f-type"
              value={careersFilter.type}
              onChange={e =>
                setCareersFilter(prev => ({ ...prev, type: e.target.value }))
              }
            >
              <option value="">Any work type</option>
              <option value="Full-time">Full-time</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div id="listings">
            {filteredJobs.length ? (
              <div className="jobs">
                {filteredJobs.map(job => {
                  const st = getJobStatus(job);
                  const client = clients.find(c => c.id === job.clientId);
                  const isDone = st === 'Filled' || st === 'Closed';
                  const left = daysDiff(job.closes);
                  const whenText =
                    st === 'Filled'
                      ? 'Role filled'
                      : st === 'Closed'
                      ? 'Applications closed'
                      : left === 0
                      ? 'Closes today'
                      : `Closes in ${left} day${left === 1 ? '' : 's'}`;

                  return (
                    <article
                      key={job.id}
                      className={`card job ${isDone ? 'dim' : ''}`}
                    >
                      <div className="row spread">
                        <StatusChip status={st} />
                        <span className="xs muted">{whenText}</span>
                      </div>
                      <h3>
                        <button
                          type="button"
                          onClick={() =>
                            openModal({ type: 'job', id: job.id, mode: 'detail' })
                          }
                        >
                          {job.title}
                        </button>
                      </h3>
                      <p className="muted">
                        {job.listing.confidential
                          ? `Confidential client · ${client ? client.industry : 'Corporate'}`
                          : client?.name}
                      </p>
                      <ul className="meta">
                        <li>
                          <MapPin size={15} />
                          {job.location}
                        </li>
                        <li>{job.type}</li>
                        <li>{job.category}</li>
                        {job.listing.showSalary && (
                          <li>
                            {formatNaira(job.salary[0])} to {formatNaira(job.salary[1])} a
                            month
                          </li>
                        )}
                      </ul>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty">
                <b>No roles match these filters.</b>
                <p style={{ marginTop: '6px' }}>Clear a filter or search a broader skill.</p>
                <p style={{ marginTop: '12px' }}>
                  <button
                    type="button"
                    className="btn ghost sm"
                    onClick={clearFilters}
                  >
                    Clear filters
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3 Steps section */}
      <section className="section gut" style={{ paddingTop: '8px' }}>
        <div className="inner">
          <div className="steps3">
            <div className="card">
              <b>1</b>
              <h3 className="caps" style={{ margin: '8px 0 6px', fontSize: '22px' }}>
                Apply once
              </h3>
              <p className="muted">
                Upload your CV as a PDF or DOCX, or use our Google Form, and answer three
                quick questions. We score every CV the same way against the role.
              </p>
            </div>
            <div className="card">
              <b>2</b>
              <h3 className="caps" style={{ margin: '8px 0 6px', fontSize: '22px' }}>
                Get a reference
              </h3>
              <p className="muted">
                Your reference number appears as soon as you submit. Keep it to check your
                status later.
              </p>
            </div>
            <div className="card">
              <b>3</b>
              <h3 className="caps" style={{ margin: '8px 0 6px', fontSize: '22px' }}>
                Track every step
              </h3>
              <p className="muted">
                Confirm a one-time code and see where your application stands, from
                received to placed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div style={{ marginTop: 'auto' }}>
        <PublicFooter />
      </div>
    </div>
  );
};
