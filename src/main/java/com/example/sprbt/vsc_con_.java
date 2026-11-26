package com.example.sprbt;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RequestParam;


@Controller  // http://
public class vsc_con_ {
    
@GetMapping("/")
@ResponseBody 

public String html () {
    return "html";

}

//server - html => web browser 
// html() => @GetMapping("/html") @RequestMapping

/* 
@GetMapping("path")
public String getMethodName(@RequestParam String param) {
    return new String();
}
*/

// getMethodName => html


@GetMapping("/html")
public String html(@RequestParam String param) {
    return "html";  // html file name
}




}
