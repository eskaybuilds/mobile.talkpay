import { ApiError, useHealthControllerCheck } from '@talkpay/shared/data-access/api-client';
import { Button, Screen, StateBlock, Text } from '@talkpay/shared/ui/ui-kit';
import { useTranslation } from '@talkpay/shared/utils/i18n';
import { CircleAlert } from 'lucide-react-native';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

// Phase 0 placeholder, not a designed screen: it proves Postgres → /health → OpenAPI → Orval → TanStack Query.
export default function HomeRoute() {
  const t = useTranslation('APP.HEALTH');
  const tShared = useTranslation('SHARED');
  const { data, error, isPending, isError, refetch, isRefetching } = useHealthControllerCheck();

  if (isError) {
    return (
      <Screen>
        <StateBlock
          tone='danger'
          icon={CircleAlert}
          title={tShared('ERRORS.GENERIC_TITLE')}
          body={tShared('ERRORS.GENERIC_BODY')}
          caption={error instanceof ApiError ? t('TEXT_HTTP_STATUS', { status: error.status }) : t('TEXT_NO_RESPONSE')}
          actions={<Button label={tShared('ACTIONS.TRY_AGAIN')} loading={isRefetching} onPress={() => refetch()} />}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.body}>
        <Text variant='title1' accessibilityRole='header'>
          {t('TITLE')}
        </Text>
        {isPending ? (
          <Text color='textSecondary'>{t('TEXT_CHECKING')}</Text>
        ) : (
          <>
            <Text>{t('TEXT_API_STATUS', { status: data.status })}</Text>
            <Text>
              {t('TEXT_DATABASE_STATUS', { status: data.info?.database?.status ?? t('TEXT_STATUS_UNKNOWN') })}
            </Text>
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: theme.space.space2 },
}));
