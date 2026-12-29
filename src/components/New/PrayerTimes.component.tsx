import Box from '@mui/material/Box';
import Stack, { StackProps } from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useContext } from 'react';
import { PrayerTimes as IPrayerTimes, PrayerTimesContext } from 'lib/context/PrayerTimes.context';
import { useDevice } from 'lib/hooks/useDevice';
import { fluid } from 'lib/utils/fluid';

export const PrayerTimes = () => {
	const { prayerTimes } = useContext(PrayerTimesContext);
	const { isLgDown } = useDevice();

	return (
		<>
			{isLgDown ? (
				<Stack gap={2} flex={1} justifyContent="space-between">
					<PrayerTime prayer="İmsak" subPrayer="Fadjr" time={prayerTimes.today.Imsak} value="Imsak" />
					<PrayerTime prayer="Güneş" subPrayer="Shoeroeq" time={prayerTimes.today.Gunes} value="Gunes" />
					<PrayerTime prayer="Öğle" subPrayer="Dhoer" time={prayerTimes.today.Ogle} value="Ogle" />
					<PrayerTime prayer="İkindi" subPrayer="'Asr" time={prayerTimes.today.Ikindi} value="Ikindi" />
					<PrayerTime prayer="Akşam" subPrayer="Maghrib" time={prayerTimes.today.Aksam} value="Aksam" />
					<PrayerTime prayer="Yatsı" subPrayer="'Isjaa" time={prayerTimes.today.Yatsi} value="Yatsi" />
				</Stack>
			) : (
				<Box display="grid" gridTemplateColumns="repeat(3, 1fr)" gap={fluid(32)} flex={1}>
					<PrayerTime prayer="İmsak" subPrayer="Fadjr" time={prayerTimes.today.Imsak} value="Imsak" />
					<PrayerTime prayer="Güneş" subPrayer="Shoeroeq" time={prayerTimes.today.Gunes} value="Gunes" />
					<PrayerTime prayer="Öğle" subPrayer="Dhoer" time={prayerTimes.today.Ogle} value="Ogle" />
					<PrayerTime prayer="İkindi" subPrayer="'Asr" time={prayerTimes.today.Ikindi} value="Ikindi" />
					<PrayerTime prayer="Akşam" subPrayer="Maghrib" time={prayerTimes.today.Aksam} value="Aksam" />
					<PrayerTime prayer="Yatsı" subPrayer="'Isjaa" time={prayerTimes.today.Yatsi} value="Yatsi" />
				</Box>
			)}
		</>
	);
};

const PrayerTime = ({
	prayer,
	subPrayer,
	time,
	value
}: {
	prayer: string;
	subPrayer: string;
	time: string;
	value: keyof IPrayerTimes;
}) => {
	const { isLgDown } = useDevice();
	const { activePrayer } = useContext(PrayerTimesContext);
	const isActive = activePrayer === value;

	const ComponentToRender = (props: StackProps) => {
		return (
			<Stack
				direction="column"
				alignItems="flex-start"
				justifyContent="center"
				px={2}
				py={{ xs: 1.5, lg: fluid(5) }}
				bgcolor="#2C3344"
				borderRadius={2}
				{...props}
				sx={{
					background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
					backdropFilter: 'blur(10px)',
					border: '1px solid rgba(255, 255, 255, 0.3)',
					textShadow: '3px 3px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000',
					...(isActive && {
						background: 'linear-gradient(135deg, rgba(27, 163, 156, 0.8), rgba(27, 163, 156, 0.6))'
					}),
					...props.sx
				}}
			>
				<Stack
					direction={{ xs: 'row', lg: 'column' }}
					alignItems="center"
					justifyContent="space-between"
					gap={{ lg: fluid(24) }}
					width="100%"
				>
					<Stack direction={{ xs: 'column', lg: 'row' }} alignItems={{ lg: 'center' }} gap={{ lg: fluid(16) }}>
						<Typography variant="h3" fontWeight="bold" fontSize={{ xs: 32, lg: fluid(64) }} lineHeight={{ lg: 1 }}>
							{prayer}
						</Typography>
						<Box
							display={{ xs: 'none', lg: 'block' }}
							width={fluid(14)}
							height={fluid(14)}
							borderRadius="50%"
							bgcolor="currentColor"
							sx={{ opacity: isActive ? 1 : 0.5 }}
						/>
						<Typography
							variant="body1"
							fontWeight="bold"
							lineHeight={1}
							sx={{
								opacity: isActive ? 1 : 0.5,
								fontSize: { xs: 24, lg: fluid(44) }
							}}
						>
							{subPrayer}
						</Typography>
					</Stack>
					<Typography
						variant="h3"
						fontWeight="bold"
						fontSize={{ xs: 32, lg: fluid(130) }}
						lineHeight={{ xs: 1, lg: 0.85 }}
					>
						{time}
					</Typography>
				</Stack>
			</Stack>
		);
	};

	if (isLgDown) {
		return <ComponentToRender flex={1} />;
	}

	return <ComponentToRender />;
};
