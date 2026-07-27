import type { NextPage } from 'next'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Head from 'next/head'
import styles from '../styles/Home.module.css'
import Typography from '@mui/material/Typography';

const Home: NextPage = () => {
  return (
    <div className={styles.container}>
      <Head>
        <title>King Triton Admin</title>
        <meta name="description" content="Admin interface for King Triton" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <Card sx={{ minWidth: 275, margin: 4 }} >
            <CardContent>
                <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                    Reservations Today
                </Typography>
                <Typography variant="h2" component="h2">
                    12
                </Typography>
            </CardContent>
        </Card>
        <Card sx={{ minWidth: 275, margin: 4 }}>
            <CardContent>
                <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                    Reservations Tomorrow
                </Typography>
                <Typography variant="h2" component="h2">
                    5
                </Typography>
            </CardContent>
        </Card>
        <Card sx={{ minWidth: 275 }}>
            <CardContent>
                <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                    Reservations This Week
                </Typography>
                <Typography variant="h2" component="h2">
                    17
                </Typography>
            </CardContent>
        </Card>
      </main>
    </div>
  )
}

export default Home
