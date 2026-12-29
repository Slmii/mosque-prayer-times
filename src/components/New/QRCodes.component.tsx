import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { fluid } from 'lib/utils/fluid';
import QRCode from 'react-qr-code';

const QR_LINKS = [
	{
		label: 'Yildirim Beyazit Camii Site',
		link: 'https://yildirim-beyazit.nl'
	},
	{
		label: 'Namaz Vakitleri / Gebedstijden',
		link: 'https://prayer-times.yildirim-beyazit.nl/new'
	},
	{
		label: 'Camiye Bağış / Donatie Moskee',
		link: 'https://betaalverzoek.rabobank.nl/betaalverzoek/?id=OHIeKVpERniSu6fB2bSNcg'
	},
	{
		label: 'Üye ol / Word lid',
		link: 'https://www.yildirim-beyazit.nl/membership'
	}
];

export const QRCodes = () => {
	return (
		<Stack direction="row" alignItems="center" justifyContent="center" gap={fluid(80)}>
			{QR_LINKS.map(qr => (
				<Stack alignItems="center" key={qr.link}>
					<Stack alignItems="center" bgcolor="white" p={1} borderRadius={2}>
						<QRCode value={qr.link} viewBox={`0 0 256 256`} style={{ width: fluid(212), height: 'auto' }} />
					</Stack>
					<Typography textAlign="center" variant="h6" fontSize={fluid(25)} mt={0.5}>
						{qr.label}
					</Typography>
				</Stack>
			))}
		</Stack>
	);
};
