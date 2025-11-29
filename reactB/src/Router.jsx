import {createBrowserRouter} from 'react-router-dom'
import Layout from './component/layout/Layout'
import Top3 from './component/top3/Top3'
import Top2 from './component/top2/Top2'
import Top4 from './component/top4/Top4'
import Top5 from './component/top5/Top5'
import Top6 from './component/top6/Top6'
import Top7 from './component/top7/Top7'


export const bacend = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        children: [
            {
                path: 'rot3',
                element: <Top3/>
            }, 
            {
                path: 'rot4',
                element: <Top4/>
            },
            {
                path: 'rot5',
                element: <Top5/>
            },
            {
                path: 'rot6',
                element: <Top6/>
            },
            {
                path: 'rot7',
                element: <Top7/>
            }
        ]
    }
])

