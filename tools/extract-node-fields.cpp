#include "continue_editor/editor_app.hpp"
#include "continue_editor/script_document.hpp"
#include "continue_editor/script_node_labels.hpp"
#include "continue_runtime/json.hpp"
#include <iostream>
#include <set>
#include <string>
namespace continue_editor {
struct PageHistoryTestAccess {
 static Value project() {
  ProjectDraft draft; draft.title="Referência";
  auto doc=make_project(draft,"project-12345678-1234-1234-1234-123456789abc",1);
  return new_asset(doc,"Personagem","#60A5FA","22345678-1234-1234-1234-123456789abc",2);
 }
 static Array inspect(EditorApp& app,const Value& n){
  app.draws_.clear();app.hits_.clear();
  app.script_card_controls(0,0,390,n);
  Array fields;
  for(const auto& h:app.hits_) {
   const std::string prefix="sc-card:doc:";
   if(!h.action.starts_with(prefix))continue;
   const auto id=h.action.substr(prefix.size());
   if(id.starts_with("expression:")||id=="color")continue;
   const bool num=id.starts_with("number:");
   std::string label;
   for(const auto& v:app.draws_){
    if(string_at(v,"kind")!="text" || number_at(v,"size")>12)continue;
    const auto y=number_at(v,"y");
    if((num?y<h.y && y>=h.y-75:y>=h.y && y<h.y+h.h) && !string_at(v,"value").empty()){
      label=string_at(v,"value");if(!num)break;
    }
   }
   if(!label.empty())fields.emplace_back(Object{{"id",text(id)},{"label",text(label)}});
  }
  return fields;
 }
 static Value run(){
  EditorApp app;
  app.frame(390,1800,1);
  app.opened_=project();
  Object result;
  for(const auto& item:script_node_labels) {
   auto n=object_action_defaults(item.type);
   n.as_object()["id"]=text("doc");
   n.as_object()["type"]=text(std::string(item.type));
   const auto asset_id=string_at(app.opened_.find("project")->find("assets")->as_array().front(),"id");
   n.as_object()["targetAssetId"]=text(asset_id);
   n.as_object()["targetAssetIds"]=Value(Array{text(asset_id)});
   auto fields=inspect(app,n);
   std::set<std::string> seen;
   for(const auto& f:fields)seen.insert(string_at(f,"id")+"|"+string_at(f,"label"));
   const std::pair<const char*,const char*> choices[]={{"actionExecutionMode","count"},{"actionExecutionMode","duration"},{"objectInstanceFilter","specific"},{"objectInstanceFilter","between"},{"objectInstanceFilter","numbers"},{"variableScope","object"},{"variableScope","global"},{"variableType","number"},{"variableType","text"},{"variableType","boolean"},{"variableType","list"},{"variableType","matrix"},{"displayMode","custom"},{"cameraTracking","smooth"},{"cameraTracking","spring"},{"cameraTracking","speed"},{"zoomAnimation","animated"},{"gravityDirection","custom"},{"rotationAnimation","animated"},{"flipAnimation","animated"},{"transitionProperty","tint"},{"objectPressRequiresFingerOver","allow"},{"repeatValueSource","expression"},{"tileSource","tileset"},{"sceneTransition","dither"},{"sceneTransition","iris"},{"sceneTransition","curtain"},{"sceneTransition","blinds"},{"displayAxis","width"},{"cameraTracking","fixed-speed"},{"movementConditionMode","x"},{"movementConditionMode","y"},{"movementConditionMode","angle"},{"textOption","on"},{"variableFormat","list"},{"variableFormat","matrix"},{"textSource","expression"},{"transitionProperty","tint-color"},{"layerConditionProperty","x"},{"rayTargetInstanceMode","specific"},{"targetVariableType","number"},{"targetVariableType","text"},{"targetVariableType","boolean"},{"targetVariableType","list"},{"targetVariableType","matrix"}};
   for(const auto& [key,value]:choices){
    auto variant=n;
    variant.as_object()[key]=text(value);
    for(auto& f:inspect(app,variant)){
      if(seen.insert(string_at(f,"id")+"|"+string_at(f,"label")).second){
        f.as_object()["when"]=text(std::string(key)+":"+value);
        fields.push_back(std::move(f));
      }
    }
   }
   result[std::string(item.type)]=Value(std::move(fields));
  }
  return Value(result);
 }
};
}
int main(){try{std::cout<<continue_runtime::json::stringify(continue_editor::PageHistoryTestAccess::run(),0);}catch(const std::exception& e){std::cerr<<e.what();return 1;}}
