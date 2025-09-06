import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  topheader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#4CAF50',
    padding: 10,
    height: 60,
  },
  headerIconsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerMiddle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
    marginLeft: 5,
  },
  headerIconsRight: {
    flexDirection: 'row',
  },
  sportNav: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  sportItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginHorizontal: 5,    

  },
  activeSport: {
    borderBottomWidth: 2,
    borderBottomColor: 'green',

  },
  sportText: {
    marginLeft: 5,
    color: 'grey',

  },
  activeSportText: {
    color: 'black',
    fontWeight: 'bold',

  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 15,
  },
  myMatchesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },
  myMatchesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  myMatchesViewAll: {
    fontSize: 14,
    color: '#4CAF50',
  },
  matchCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 5,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  matchCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  matchType: {
    fontSize: 12,
    color: 'gray',
  },
  matchDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  teamContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teamIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'green',
  },
  teamName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  completedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'green',
    marginRight: 5,
  },
  statusText: {
    color: 'green',
    fontWeight: 'bold',
    fontSize: 12,
  },
  timeLeft: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  matchFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  contestTag: {
    backgroundColor: '#3792cb',
    borderRadius: 5,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginRight: 10,
  },
  contestTagText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  contestPrize: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  matchFooterIcons: {
    flexDirection: 'row',
    marginLeft: 'auto',
  },
  bannerContainer: {
    borderRadius: 10,
    overflow: 'hidden',
    marginVertical: 15,
  },
  bannerImage: {
    width: '100%',
    height: 100,
  },
  upcomingMatchesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  upcomingMatchesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  paginationDots: {
    flexDirection: 'row',
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 3,
  },
  activeDot: {
    backgroundColor: '#4CAF50',
  },
  noMatchesContainer: {
    alignItems: 'center',
    padding: 20,
  },
  noMatchesText: {
    color: 'gray',
  }
});
export default styles;