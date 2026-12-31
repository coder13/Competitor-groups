import { faBookmark as faBookmarkOutline } from '@fortawesome/free-regular-svg-icons/faBookmark';
import { faBookmark } from '@fortawesome/free-solid-svg-icons/faBookmark';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import { usePinnedCompetitions } from '@/hooks/UsePinnedCompetitions';
import { useCompetition } from '@/hooks/queries/useCompetition';
import { Button } from '../Button';

export const PinCompetitionButton = ({ competitionId }: { competitionId: string }) => {
  const { t } = useTranslation();
  const { data, error } = useCompetition(competitionId);
  const { pinnedCompetitions, pinCompetition, unpinCompetition } = usePinnedCompetitions();

  const isPinned = pinnedCompetitions.some((c) => c.id === competitionId);

  return (
    <div>
      <Button
        variant="light"
        aria-label={t('common.bookmarkCompetition')}
        aria-pressed={isPinned}
        onClick={() => {
          if (isPinned) {
            unpinCompetition(competitionId);
          } else if (data) {
            pinCompetition(data);
          }
        }}
        disabled={!data && !error}>
        {isPinned ? (
          <FontAwesomeIcon icon={faBookmark} className="text-yellow-500" />
        ) : (
          <FontAwesomeIcon icon={faBookmarkOutline} />
        )}
      </Button>
    </div>
  );
};
