import { faBookmark } from '@fortawesome/free-solid-svg-icons/faBookmark';
import { faTowerBroadcast } from '@fortawesome/free-solid-svg-icons/faTowerBroadcast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { hasFlag } from 'country-flag-icons';
import getUnicodeFlagIcon from 'country-flag-icons/unicode';
import { Link } from 'react-router-dom';
import { formatDateRange } from '@/lib/time';

interface CompetitionListItemProps {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
  country_iso2: string;
  city: string;
  isLive: boolean;
  isBookmarked?: boolean;
  variant?: 'card' | 'dropdown';
}

export const CompetitionListItem = ({
  id,
  name,
  start_date,
  end_date,
  country_iso2,
  city,
  isLive,
  isBookmarked,
  variant = 'card',
}: CompetitionListItemProps) => {
  const endDate = new Date(
    new Date(end_date).getTime() + 1000 * 60 * new Date().getTimezoneOffset(),
  );

  const Item = variant === 'dropdown' ? 'div' : 'li';
  const content = (
    <Item
      className={classNames(
        variant === 'card'
          ? 'link-card list-none flex flex-row cursor-pointer group hover-transition my-1 type-body'
          : 'list-none flex flex-row cursor-pointer group hover-transition type-body w-full px-2 py-2',
        {
          'opacity-50': endDate < new Date(Date.now() - 1000 * 60 * 60 * 24),
        },
      )}>
      {hasFlag(country_iso2) && (
        <div className="flex flex-shrink mr-2 type-title"> {getUnicodeFlagIcon(country_iso2)} </div>
      )}
      <div className="flex-1">
        <p className="type-heading leading-1 dark:text-white"> {name} </p>{' '}
        <p className="type-body-sm text-muted leading-1">
          {formatDateRange(start_date, end_date)}
          {'  '}&#8211;{'  '}
          {city}
        </p>
      </div>
      {isLive && (
        <div className="flex items-center flex-shrink px-2 type-title">
          <FontAwesomeIcon icon={faTowerBroadcast} className="text-green-500" />
        </div>
      )}
      {isBookmarked && !isLive && (
        <div className="flex items-center flex-shrink px-2 type-title">
          <FontAwesomeIcon icon={faBookmark} className="text-yellow-500" />
        </div>
      )}
    </Item>
  );

  return variant === 'dropdown' ? content : <Link to={`/competitions/${id}`}>{content}</Link>;
};
