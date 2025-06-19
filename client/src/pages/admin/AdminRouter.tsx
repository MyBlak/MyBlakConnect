import { Switch, Route } from "wouter";
import AdminDashboard from "./Dashboard";
import UserManager from "./UserManager";
import ContentManager from "./Content";
import MediaManager from "./MediaManager";
import TvCms from "./TvCms";
import CulturalMapManager from "./CulturalMapManager";
import AnalyticsOverview from "./Analytics";
import AdminSettings from "./Settings";

export default function AdminRouter() {
  return (
    <Switch>
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/users" component={UserManager} />
      <Route path="/admin/content" component={ContentManager} />
      <Route path="/admin/media" component={MediaManager} />
      <Route path="/admin/tv-cms" component={TvCms} />
      <Route path="/admin/cultural-map" component={CulturalMapManager} />
      <Route path="/admin/analytics" component={AnalyticsOverview} />
      <Route path="/admin/settings" component={AdminSettings} />
    </Switch>
  );
}