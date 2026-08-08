// Write your code here
import {Component} from 'react'

import Loader from 'react-loader-spinner'

import LatestMatch from '../LatestMatch'

import MatchCard from '../MatchCard'

import './index.css'

class TeamMatches extends Component{

state={

isLoading:true,

teamBanner:"",

latestMatch:{},

recentMatches:[]

}

componentDidMount(){

this.getData()

}

getData = async ()=>{

const {match}=this.props

const {id}=match.params

const response =
await fetch(
`https://apis.ccbp.in/ipl/${id}`
)

const data =
await response.json()

const latest={

umpires:
data.latest_match_details.umpires,

result:
data.latest_match_details.result,

manOfTheMatch:
data.latest_match_details.man_of_the_match,

id:
data.latest_match_details.id,

date:
data.latest_match_details.date,

venue:
data.latest_match_details.venue,

competingTeam:
data.latest_match_details.competing_team,

competingTeamLogo:
data.latest_match_details.competing_team_logo,

firstInnings:
data.latest_match_details.first_innings,

secondInnings:
data.latest_match_details.second_innings,

matchStatus:
data.latest_match_details.match_status

}

const recent=
data.recent_matches.map(each=>({

umpires:each.umpires,

result:each.result,

manOfTheMatch:
each.man_of_the_match,

id:each.id,

date:each.date,

venue:each.venue,

competingTeam:
each.competing_team,

competingTeamLogo:
each.competing_team_logo,

firstInnings:
each.first_innings,

secondInnings:
each.second_innings,

matchStatus:
each.match_status

}))

this.setState({

teamBanner:
data.team_banner_url,

latestMatch:latest,

recentMatches:recent,

isLoading:false

})

}

render(){

const{

isLoading,
teamBanner,
latestMatch,
recentMatches

}=this.state

return(

<div>

{isLoading?

<div testid="loader">

<Loader
type="Oval"
color="#ffffff"
height={50}
width={50}
/>

</div>

:

<div>

<img
src={teamBanner}
alt="team banner"
/>

<LatestMatch
latestMatch={latestMatch}
/>

<ul>

{recentMatches.map(each=>(
<MatchCard
key={each.id}
matchDetails={each}
/>
))}

</ul>

</div>

}

</div>

)

}

}

export default TeamMatches

