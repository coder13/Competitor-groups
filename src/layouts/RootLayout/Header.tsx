import { faGear } from '@fortawesome/free-solid-svg-icons/faGear';
import { faHome } from '@fortawesome/free-solid-svg-icons/faHome';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useQueryClient } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { Popover } from 'react-tiny-popover';
import { useCompetition } from '@/hooks/queries/useCompetition';
import { UserCompsResponse } from '@/lib/api';
import { FEATURE_FLAGS } from '@/lib/featureFlags';
import { useAuth } from '@/providers/AuthProvider';
import { useWCIF } from '@/providers/WCIFProvider';

export default function Header() {
  const { t } = useTranslation();
  const { user, signIn, signOut } = useAuth();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const { competitionId } = useParams();

  const queryClient = useQueryClient();

  const { data: comp } = useCompetition(competitionId);
  const { wcif } = useWCIF();

  const competitionName = useMemo(() => {
    if (comp?.name) {
      return comp.name;
    }
    if (wcif?.name) {
      return wcif.name;
    }

    const upcomingCompetitions = queryClient.getQueryData<{ pages: CondensedApiCompetiton[][] }>([
      'upcomingCompetitions',
    ]);
    const myCompetitions = queryClient
      .getQueriesData<UserCompsResponse>({ queryKey: ['userCompetitions'] })
      .map(([, data]) => data)
      .find(Boolean);

    const allCompetitions = [
      ...(upcomingCompetitions?.pages?.flat() || []),
      ...(myCompetitions?.upcoming_competitions || []),
      ...(myCompetitions?.ongoing_competitions || []),
    ];

    const competition = allCompetitions?.find((c) => c.id === competitionId);

    if (competition) {
      return competition.name;
    }

    return undefined;
  }, [comp, competitionId, queryClient, wcif]);

  return (
    <header className="z-20 flex items-center w-full h-12 p-2 shadow-md print:hidden bg-panel">
      <div className="flex items-center space-x-1">
        <Link to="/" className="link-inline" aria-label={t('common.home')}>
          <FontAwesomeIcon icon={faHome} />
        </Link>
        {competitionId && <span className="text-tertiary">{' / '}</span>}
        {competitionId && (
          <Link to={`/competitions/${competitionId}`} className="link-inline">
            {competitionName || competitionId}
          </Link>
        )}
      </div>
      <div className="flex flex-1" />
      {user ? (
        <Popover
          isOpen={isPopoverOpen}
          positions={['bottom']} // if you'd like, you can limit the positions
          align="end"
          onClickOutside={() => setIsPopoverOpen(false)} // handle click events outside of the popover/target here!
          containerStyle={{
            zIndex: '50',
          }} // a style object to be applied to the popover container
          content={
            <div
              className="z-50 mt-2 border-2 shadow-xl bg-panel border-tertiary-weak"
              onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
              {FEATURE_FLAGS.personalUserPage && (
                <Link to="/me" className="block w-32 px-3 py-2 link-inline hover-bg-tertiary">
                  My profile
                </Link>
              )}
              <Link to="/settings" className="block w-32 px-3 py-2 link-inline hover-bg-tertiary">
                {t('header.settings')}
              </Link>
              <button
                onClick={signOut}
                className="w-32 px-3 py-2 text-left link-inline hover-bg-tertiary">
                Logout
              </button>
            </div>
          }>
          <div
            className="relative flex items-center justify-center w-10 h-10 rounded-full cursor-pointer"
            onClick={() => setIsPopoverOpen((prev) => !prev)}>
            <img src={user.avatar?.thumb_url || ''} alt={user.name} className="rounded-full" />
          </div>
        </Popover>
      ) : (
        <div className="flex items-center space-x-2">
          <button onClick={signIn} className="link-inline type-label text-primary">
            {t('common.login')}
          </button>
          <Link to="/settings" className="link-inline" aria-label={t('header.settings')}>
            <FontAwesomeIcon icon={faGear} />
          </Link>
        </div>
      )}
    </header>
  );
}
